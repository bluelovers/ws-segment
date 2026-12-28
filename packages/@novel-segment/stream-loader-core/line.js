"use strict";
/**
 * 串流逐行讀取模組 (Stream Line Reader)
 *
 * 提供使用串流逐行讀取檔案的工具函式，支援非同步與同步操作。
 * 此模組是字典載入器的核心元件，用於高效處理大型字典檔案。
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReadableFromAsyncSource = exports.ReadableFromSource = exports.ReadableFromLineSource = void 0;
exports.byLine = byLine;
exports.pipeStreamLine = pipeStreamLine;
exports._createReadableBy = _createReadableBy;
exports.createStreamLine = createStreamLine;
exports.readFileLine = readFileLine;
exports.wrapStreamToPromise = wrapStreamToPromise;
const tslib_1 = require("tslib");
const fs_1 = require("fs");
const split2_1 = tslib_1.__importDefault(require("split2"));
const path_1 = require("path");
const bluebird_1 = tslib_1.__importDefault(require("bluebird"));
const stream_1 = tslib_1.__importDefault(require("stream"));
const stream_pipe_1 = require("stream-pipe");
/**
 * 建立逐行轉換串流
 *
 * 建立一個轉換串流，將輸入資料按行分割。
 * 這是處理文字檔案的基礎函式，可與任何可讀串流搭配使用。
 *
 * @param {Function} [fn] - 選擇性的每行轉換函式
 * @param {IOptions} [options] - 串流選項
 * @returns {IStreamLine} 逐行串流
 *
 * @example
 * // 基本使用
 * createReadStream('file.txt')
 *   .pipe(byLine())
 *   .on('data', line => console.log(line));
 *
 * @example
 * // 使用轉換函式
 * createReadStream('file.txt')
 *   .pipe(byLine(line => line.trim()))
 *   .on('data', line => console.log(line));
 */
function byLine(fn, options = {}) {
    if (typeof fn == 'object') {
        [options, fn] = [fn, undefined];
    }
    fn = fn || options.mapper;
    // @ts-ignore
    let wts = (0, split2_1.default)(fn);
    wts.on('pipe', function (src) {
        // @ts-ignore
        const self = this;
        /** 儲存來源串流的參考，用於後續追蹤與控制 */
        // @ts-ignore
        this['pipeFrom'] = src;
        let pipeStat = null;
        /**
         * 判斷檔案大小以支援進度追蹤功能
         * 依序嘗試不同方式取得檔案大小：bytesTotal 屬性、檔案描述符、檔案路徑
         */
        if (typeof src['bytesTotal'] == 'number') {
            self['bytesSize'] = src['bytesTotal'];
        }
        else if (src['fd']) {
            pipeStat = (0, fs_1.fstatSync)(src['fd']);
            self['bytesSize'] = pipeStat.size;
        }
        else if (src['path']) {
            let p = src['path'];
            if (src['cwd'] && !(0, path_1.isAbsolute)(src['path'])) {
                p = (0, path_1.resolve)(src['cwd'], src['path']);
            }
            pipeStat = (0, fs_1.statSync)(p);
            self['bytesSize'] = pipeStat.size;
        }
        else {
            /** 無法取得檔案大小，設為 null */
            self['bytesSize'] = null;
        }
        // @ts-ignore
        this['pipeStat'] = pipeStat;
        /**
         * 處理來源的關閉事件：
         * 來源提前關閉時補上 end()，使轉換串流得以正常收尾並觸發完成回呼；
         * 不將來源的 close 轉發為轉換串流自身的 close——
         * 轉換串流可能尚未結束，轉發會使以 for await 迭代的調用端誤判為提前關閉
         */
        src['on']('close', function () {
            // @ts-ignore
            if (!self._writableState.ended) {
                self.end();
            }
        })['on']('ready', function (...argv) {
            self['emit']('ready', ...argv);
        });
    });
    /** 根據選項註冊事件處理器，支援 on* 格式的選項 */
    Object.keys(options)
        .forEach(function (key) {
        if (key.indexOf('on') == 0 && options[key]) {
            wts.on(key.slice(2), options[key]);
        }
    });
    return wts;
}
/**
 * 將來源串流接上逐行轉換
 *
 * 以來源串流驅動 byLine 逐行分割，為非同步與同步檔案讀取共用的接線方式。
 *
 * @param {any} src - 可讀來源串流
 * @param {Function} [fn] - 選擇性的每行轉換函式
 * @param {IOptions} [options] - 串流選項
 * @returns {IStreamLine} 逐行串流
 */
function pipeStreamLine(src, fn, options) {
    return src.pipe(byLine(fn, options));
}
/**
 * 依輸入建立可讀來源
 *
 * 字串一律視為檔案路徑，交由指定的檔案讀取器建立可讀串流；
 * 可讀串流直接沿用；其餘為非同步行來源，包裝為可讀串流。
 * 使非同步與同步載入共用同一套輸入解讀規則，僅檔案讀取器有別。
 *
 * @param {ILineInput} file - 檔案路徑、可讀串流或非同步行來源
 * @param {Function} createFromFile - 檔案讀取器
 * @returns 可讀來源
 */
function _createReadableBy(file, createFromFile) {
    if (typeof file === 'string') {
        return createFromFile(file);
    }
    /** 可讀串流沿用；非同步行來源（AsyncGenerator 等）須先包裝為可讀串流 */
    if (file instanceof stream_1.default.Readable) {
        return file;
    }
    return new ReadableFromAsyncSource(file);
}
function createStreamLine(file, fn, options) {
    return pipeStreamLine(_createReadableBy(file, stream_pipe_1.createReadStream), fn, options);
}
/**
 * 建立行來源迭代器
 *
 * 將字串、可迭代物件與迭代器統一為迭代器介面，
 * 字串以單一項目交付，避免於此層重複實作換行切分。
 *
 * @param {ILineSource} source - 行來源
 * @returns {Iterator<string>} 行來源迭代器
 */
function toIterator(source) {
    /** 空字串代表無內容，不產出任何列 */
    if (source === '') {
        return {
            next() {
                return { done: true, value: undefined };
            },
        };
    }
    if (typeof source === 'string') {
        let done = false;
        return {
            next() {
                if (done) {
                    return { done: true, value: undefined };
                }
                done = true;
                return { done: false, value: source };
            },
        };
    }
    /** 迭代器本身即具 next()，可迭代物件則需先取得其迭代器 */
    if (typeof source.next === 'function') {
        return source;
    }
    return source[Symbol.iterator]();
}
/**
 * 建立非同步行來源迭代器
 *
 * 將非同步可迭代物件與非同步迭代器統一為非同步迭代器介面，
 * 與同步版 toIterator 各自負責一種驅動方式。
 *
 * @param {IAsyncLineSource} source - 非同步行來源
 * @returns {AsyncIterator<string>} 非同步行來源迭代器
 */
function toAsyncIterator(source) {
    /** 迭代器本身即具 next()，可迭代物件則需先取得其迭代器 */
    if (typeof source.next === 'function') {
        return source;
    }
    return source[Symbol.asyncIterator]();
}
/**
 * 行來源可讀串流基類 (Readable From Line Source)
 *
 * 行來源串流的共同骨架：暫停啟動、就緒事件、逐列推入與結尾處理；
 * 來源的取盡方式（同步／非同步）由子類別實作。
 */
class ReadableFromLineSource extends stream_1.default.Readable {
    constructor() {
        super();
        /**
         * 來源是否已取盡
         */
        this.lineEnd = false;
        /**
         * ready 事件是否已發出
         *
         * 逐行轉換僅於 pipe 時轉發來源的 ready 事件，
         * 故必須在管線接上後才可發出，且每次載入僅需一次。
         */
        this.lineReady = false;
        /** 以暫停狀態啟動，交由 pipe 或 run() 驅動 */
        this.pause();
    }
    /**
     * 推入一列
     *
     * 以換行結尾：同步驅動時串流結尾的 flush 屬於 nextTick，
     * 若不自行補上換行，最後一列將在載入完成後才被產出
     *
     * @param {string} value - 列內容
     */
    _pushLine(value) {
        this.push(value.endsWith('\n') ? value : value + '\n');
    }
    /**
     * 結束串流
     *
     * 來源取盡時以 null 結束，逐行轉換隨之收尾並觸發完成回呼。
     */
    _finishLine() {
        this.lineEnd = true;
        this.push(null);
    }
    /**
     * 發出 ready 事件
     *
     * 載入串流藉此初始化值陣列 (value)。
     */
    _emitReady() {
        if (this.lineReady) {
            return;
        }
        this.lineReady = true;
        this.emit('ready', this);
    }
}
exports.ReadableFromLineSource = ReadableFromLineSource;
/**
 * 以來源建立的可讀串流 (Readable From Source)
 *
 * 自同步來源逐項拉取資料並推入串流：非同步路徑由 pipe 驅動並保留背壓，
 * 同步路徑則由 run() 一次性驅動至結尾，兩路徑共用同一個來源讀取實作。
 */
class ReadableFromSource extends ReadableFromLineSource {
    /**
     * 建構子
     *
     * @param {ILineSource} source - 行來源
     */
    constructor(source) {
        super();
        this.lineSource = toIterator(source);
    }
    /**
     * 內部讀取方法
     *
     * 自來源取得下一列並推入串流；來源取盡時以 null 結束串流。
     *
     * @override
     */
    _read() {
        this._emitReady();
        if (this.lineEnd) {
            return;
        }
        let r = this.lineSource.next();
        if (r.done) {
            this._finishLine();
            return;
        }
        this._pushLine(r.value);
    }
    /**
     * 執行串流
     *
     * 啟動並同步讀取來源至結尾，為同步載入路徑的驅動入口。
     *
     * @returns {this} 此實例
     */
    run() {
        this.resume();
        this._emitReady();
        /** 持續讀取直到來源取盡 */
        while (!this.lineEnd) {
            this.read();
        }
        return this;
    }
}
exports.ReadableFromSource = ReadableFromSource;
/**
 * 以非同步來源建立的可讀串流 (Readable From Async Line Source)
 *
 * 自非同步來源（AsyncGenerator 等）逐項拉取資料並推入串流：
 * _read() 發起非同步取數，完成時推入下一列，取數期間以 linePending 避免重入。
 * 非同步來源無法於單一呼叫內排乾，故不得用於同步載入方法。
 */
class ReadableFromAsyncSource extends ReadableFromLineSource {
    /**
     * 建構子
     *
     * @param {IAsyncLineSource} source - 非同步行來源
     */
    constructor(source) {
        super();
        /**
         * 是否有尚未完成的取數
         */
        this.linePending = false;
        this.lineSource = toAsyncIterator(source);
    }
    /**
     * 內部讀取方法
     *
     * 發起非同步取數，於完成時推入下一列或結束串流；
     * 取數進行中不重入，完成後由推入觸發下一次讀取。
     *
     * @override
     */
    _read() {
        this._emitReady();
        if (this.lineEnd || this.linePending) {
            return;
        }
        this.linePending = true;
        /** 以 Promise.resolve 包覆，使誤傳同步迭代器時亦不致直接拋出型別錯誤 */
        Promise.resolve(this.lineSource.next()).then((r) => {
            this.linePending = false;
            if (this.lineEnd) {
                return;
            }
            if (r.done) {
                this._finishLine();
                return;
            }
            this._pushLine(r.value);
        }, (err) => {
            this.linePending = false;
            this.destroy(err);
        });
    }
    /**
     * 執行串流
     *
     * 非同步來源無法於單一呼叫內排乾，同步載入路徑不適用，於此明確拒絕。
     *
     * @returns never
     */
    run() {
        throw new TypeError('Sync loading source must be drivable to the end: ReadableFromAsyncSource.run() is not supported; an async line source cannot be used with sync loading methods');
    }
}
exports.ReadableFromAsyncSource = ReadableFromAsyncSource;
function readFileLine(file, fn, options) {
    return wrapStreamToPromise(createStreamLine(file, fn, options));
}
/**
 * 將串流包裝為 Promise
 *
 * 將串流包裝在 Promise 中，當串流關閉或完成時解析。
 * 這允許使用 async/await 語法等待串流處理完成。
 *
 * @template T - 串流類型
 * @param {T} stream - 要包裝的串流
 * @returns {IPromiseStream<T>} Promise 包裝的串流
 *
 * @example
 * const promiseStream = wrapStreamToPromise(createReadStream('file.txt'));
 * promiseStream.stream.on('data', chunk => console.log(chunk));
 * await promiseStream;
 */
function wrapStreamToPromise(stream) {
    let resolve, reject;
    let promise = new bluebird_1.default(function () {
        resolve = arguments[0];
        reject = arguments[1];
    });
    stream
        .on('close', function (...argv) {
        // @ts-ignore
        resolve(this);
        //console.log('d.close', ...argv);
    })
        .on('finish', function (...argv) {
        // @ts-ignore
        resolve(this);
        //console.log('d.close', ...argv);
    })
        .on('error', function (...argv) {
        reject(...argv);
    });
    promise.stream = stream;
    // @ts-ignore
    promise = promise.bind(stream);
    promise.stream = stream;
    return promise;
}
/*
 * 使用範例:

let p = readFileLine('../.gitignore', {

    mapper(data: string)
    {
        return data;
    },

});

p.stream.on('data', function (data)
{
    console.log(data);
});

p.then(function (d: IPipe<ReadStream, NodeJS.WritableStream>)
{
    console.log(this === p.stream, d === this);
});
*/
exports.default = exports;
//# sourceMappingURL=line.js.map