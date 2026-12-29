"use strict";
/**
 * 字典載入器核心模組 (Dictionary Loader Core)
 *
 * 提供字典載入器的基礎類別與工具函式。
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoaderClass = void 0;
const tslib_1 = require("tslib");
const crlf_normalize_1 = require("crlf-normalize");
const line_1 = require("@novel-segment/stream-loader-core/line");
const stream_1 = tslib_1.__importDefault(require("@novel-segment/stream-loader-core/stream"));
const sync_1 = tslib_1.__importDefault(require("@novel-segment/stream-loader-core/sync"));
const core_decorators_1 = require("core-decorators");
/**
 * 載入器類別
 *
 * 字典載入器的基礎類別，提供檔案載入、
 * 行解析與序列化功能。
 *
 * @template T - 載入資料陣列的類型
 * @template TRow - 每行資料的類型
 * @template TRuntime - 執行期物件 (Runtime) 類型，約束各 hook 接收的 runtime 型別
 */
let LoaderClass = class LoaderClass {
    /**
     * 建構子
     *
     * 使用自訂選項初始化載入器。
     *
     * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
     * @param {...any} argv - 額外參數
     */
    constructor(options = {}, ...argv) {
        /**
         * 預設載入方法別名
         */
        this.default = this.load;
        /**
         * 預設選項
         *
         * 建構子會將選項中的 mapper 寫入此處，故須以空物件起始。
         */
        this.defaultOptions = {};
        if (options.parseLine) {
            this.parseLine = options.parseLine.bind(this);
        }
        if (options.stringifyLine) {
            this.stringifyLine = options.stringifyLine.bind(this);
        }
        if (options.filter) {
            this.filter = options.filter.bind(this);
        }
        if (options.mapper) {
            this.defaultOptions.mapper = options.mapper.bind(this);
        }
    }
    /**
     * 建立新的載入器實例
     *
     * 建立載入器實例的靜態工廠方法。
     *
     * @template T - 載入資料陣列的類型
     * @template TRow - 每行資料的類型
     * @template TRuntime - 執行期物件 (Runtime) 類型
     * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
     * @param {...any} argv - 額外參數
     * @returns {LoaderClass<T, TRow, TRuntime>} 新的載入器實例
     */
    static create(options = {}, ...argv) {
        return new this(options, ...argv);
    }
    /**
     * 解析單行
     *
     * 將字典檔案的一行解析為資料行。
     * 覆寫此方法以實作自訂解析邏輯。
     *
     * @param {string} input - 行內容
     * @returns {TRow} 解析後的資料行
     */
    parseLine(input) {
        return input;
    }
    /**
     * 字串化資料行
     *
     * 將資料行轉換回字串格式。
     *
     * @param {TRow} data - 要字串化的資料行
     * @returns {string} 字串表示
     */
    stringifyLine(data) {
        return data.toString();
    }
    /**
     * 序列化資料陣列
     *
     * 將資料行陣列轉換為字串。
     *
     * @param {TRow[]} data - 要序列化的資料陣列
     * @returns {string} 序列化後的字串
     */
    serialize(data) {
        let self = this;
        return data.map(function (d) {
            return self.stringifyLine(d);
        }).join(crlf_normalize_1.LF);
    }
    /**
     * 過濾行
     *
     * 解析前過濾行。
     * 返回 undefined 或 null 可跳過該行。
     *
     * @param {string} input - 行內容
     * @returns {string | undefined | null} 過濾後的行或 undefined 以跳過
     */
    filter(input) {
        return input;
    }
    /**
     * 非同步載入字典
     *
     * 載入字典檔案並返回 Promise。
     *
     * @param {ILineInput} file - 檔案路徑或可讀串流
     * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
     * @returns {Bluebird<T>} 解析為載入資料的 Promise
     */
    load(file, options = {}) {
        return (0, line_1.wrapStreamToPromise)(this.loadStream(file, options))
            .then(function (stream) {
            return stream.value;
        });
    }
    /**
     * 同步載入字典
     *
     * 同步載入字典檔案。
     *
     * @param {ILineInputSync} file - 檔案路徑或可同步驅動的行來源串流
     * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
     * @returns {T} 載入的資料
     */
    loadSync(file, options = {}) {
        let r = this.loadStreamSync(file, options);
        let value = r.value;
        /** 嘗試手動清除記憶體使用 */
        r = undefined;
        return value;
    }
    /**
     * 以同步生成器載入字典
     *
     * 以同步生成器 (Sync Generator) 逐列產出字典資料，便於以 for...of 逐列處理。
     * 內部以同步載入取得完整資料後再逐列產出。
     *
     * @param {ILineInputSync} file - 檔案路徑或可同步驅動的行來源串流
     * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
     * @returns {Generator<TRow, void, undefined>} 逐列產出資料行的生成器
     */
    *loadIterableSync(file, options = {}) {
        let stream = this.loadSync(file, options);
        for (let row of stream) {
            yield row;
        }
    }
    /**
     * 以非同步生成器載入字典
     *
     * 以非同步生成器 (Async Generator) 於讀取過程中逐列交付資料行，
     * 適合大型檔案的逐列處理，無需先載入完整資料。
     *
     * @param {ILineInput} file - 檔案路徑或可讀串流
     * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
     * @returns {AsyncGenerator<TRow, void, undefined>} 逐列產出資料行的非同步生成器
     */
    async *loadIterableAsync(file, options = {}) {
        let stream = this.loadStream(file, options);
        for await (let row of stream) {
            yield row;
        }
    }
    /**
     * 以串流方式載入字典
     *
     * 建立可讀取串流以載入字典檔案。
     *
     * @param {ILineInput} file - 檔案路徑或可讀串流
     * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
     * @param {ICallback<T>} callback - 完成回呼
     * @returns {IStreamLineWithValue<T>} 帶有值的串流
     */
    loadStream(file, options = {}, callback) {
        return this._createStream(stream_1.default, file, options, callback);
    }
    /**
     * 以同步串流方式載入字典
     *
     * 建立可讀取串流以同步載入字典檔案。
     * 返回的串流已載入完畢，可直接以 for...of 逐列取得資料行。
     *
     * @param {ILineInputSync} file - 檔案路徑或可同步驅動的行來源串流
     * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
     * @param {ICallback<T>} callback - 完成回呼
     * @returns {IStreamLineWithValueSync<T>} 帶有值且可同步迭代的串流
     */
    loadStreamSync(file, options = {}, callback) {
        return this._createStream(sync_1.default, file, options, callback);
    }
    /**
     * 內部方法：建立串流
     *
     * 使用提供的串流工廠函式建立串流。
     * 輸入型別隨所選工廠推導，同步工廠僅接受可同步驅動的來源。
     *
     * @protected
     * @template T
     * @template TFile - 輸入型別，由串流工廠與入參共同推導
     * @param {(file: TFile, options?: ILoadStreamOptions<T>) => IStreamLineWithValue<T>} fnStream - 串流工廠函式
     * @param {TFile} file - 檔案路徑或可讀串流
     * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
     * @param {ICallback<T>} callback - 完成回呼
     * @returns {IStreamLineWithValue<T>} 帶有值的串流
     */
    _createStream(fnStream, file, options = {}, callback) {
        let self = this;
        let opts = Object.assign({}, this.defaultOptions, options);
        let parseLine = opts.parseLine || self.parseLine;
        let filter = opts.filter || self.filter;
        opts.parseLine = parseLine;
        /**
         * 本次載入的執行期物件：優先採用呼叫端注入的實例，
         * 注入串流層後於各 hook 間共享，
         * 供分析器累積跨行狀態（例如以續行判斷目前行所屬的群組）
         */
        let runtime = opts.runtime = opts.runtime || {};
        let mapperFn = opts.mapper;
        let stream = fnStream(file, {
            callback,
            runtime,
            valueRetention: opts.valueRetention,
            mapper: mapperFn
                ? function mapper(line) {
                    return mapperFn(line, self, runtime);
                }
                : function mapper(line) {
                    if (filter) {
                        line = filter(line, self, runtime);
                    }
                    if (line) {
                        // @ts-ignore
                        return parseLine(line, self.parseLine, self, runtime);
                    }
                },
        });
        // @ts-ignore
        stream['pipeLoader'] = self;
        // @ts-ignore
        stream['pipeRuntimeOptions'] = opts;
        return stream;
    }
};
exports.LoaderClass = LoaderClass;
exports.LoaderClass = LoaderClass = tslib_1.__decorate([
    core_decorators_1.autobind,
    tslib_1.__metadata("design:paramtypes", [Object, Object])
], LoaderClass);
exports.default = LoaderClass;
//# sourceMappingURL=index.js.map