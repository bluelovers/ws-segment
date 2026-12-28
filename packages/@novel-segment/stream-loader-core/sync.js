"use strict";
/**
 * 同步串流載入器模組 (Synchronous Stream Loader)
 *
 * 提供字典檔案的同步串流載入功能。
 * 使用自訂的同步可讀串流實作，允許在需要同步操作的場景下使用串流 API。
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReadableSync = void 0;
exports.createLoadStreamSync = createLoadStreamSync;
exports.createStreamLineSync = createStreamLineSync;
exports.createReadStreamSync = createReadStreamSync;
const stream_1 = require("stream");
const fs_1 = require("fs");
const path_1 = require("path");
const line_1 = require("./line");
const stream_2 = require("./stream");
/**
 * 完成同步載入串流
 *
 * 掛上同步迭代器並驅動來源至結尾；
 * 檔案來源與非檔案來源共用此收尾流程，差異僅在逐行串流的建立方式。
 *
 * @template T - 資料類型
 * @param {IStreamLineWithValue<T>} stream - 逐行串流
 * @returns {IStreamLineWithValueSync<T>} 帶值且可同步迭代的串流
 */
function finishLoadStreamSync(stream) {
    let s = stream;
    /**
     * 掛上同步迭代器：於迭代時讀取已收集的值陣列，
     * 同步串流經 run() 後即完成整檔收集
     */
    s[Symbol.iterator] = function* () {
        var _a;
        /** 值型別未約束為陣列，以 any 承接以迭代已收集的值 */
        yield* ((_a = s.value) !== null && _a !== void 0 ? _a : []);
    };
    /** 執行同步串流，開始讀取來源 */
    // @ts-ignore
    s.pipeFrom['run']();
    return s;
}
/**
 * 建立同步載入串流
 *
 * 建立一個可讀串流，同步載入並收集解析後的資料。
 * 此函式是字典載入器的同步版本，適用於需要阻塞式載入的場景。
 *
 * @template T - 資料類型
 * @param {ILineInputSync} file - 檔案路徑或行來源串流
 * @param {ILoadStreamOptions<T>} options - 載入串流選項
 * @returns {IStreamLineWithValueSync<T>} 帶值且可同步迭代的串流
 */
function createLoadStreamSync(file, options = {}) {
    return finishLoadStreamSync((0, stream_2.createLoadStreamBy)(file, options, createStreamLineSync));
}
function createStreamLineSync(file, fn, options) {
    const src = (0, line_1._createReadableBy)(file, createReadStreamSync);
    /**
     * 同步載入須以 run() 驅動來源至結尾；
     * 來源不具 run() 代表誤用非同步串流，於此明確拒絕，
     * 避免延遲至收尾時才以難以辨識的錯誤失敗
     */
    if (typeof src.run !== 'function') {
        throw new TypeError('Sync loading source must be drivable to the end: s.pipeFrom.run() is not a function; an async stream cannot be used with sync loading methods');
    }
    return (0, line_1.pipeStreamLine)(src, fn, options);
}
/**
 * 建立同步可讀串流
 *
 * @param {string} file - 檔案路徑
 * @returns {ReadableSync} 同步可讀串流
 */
function createReadStreamSync(file) {
    return new ReadableSync(file);
}
/**
 * 同步可讀串流類別
 *
 * 自訂的 Readable 串流實作，以同步方式讀取檔案。
 * 這允許在需要同步操作的場景下使用串流 API 處理檔案。
 */
class ReadableSync extends stream_1.Readable {
    /**
     * 建構子
     *
     * 初始化同步可讀串流。
     *
     * @param {string} file - 檔案路徑或檔案描述符
     */
    constructor(file) {
        super();
        /**
         * 檔案描述符
         */
        this.fd = null;
        /**
         * 檔案開啟旗標
         */
        this.flags = 'r';
        /**
         * 已讀取的總位元組數
         */
        this.bytesRead = 0;
        /**
         * 結尾是否已推入串流
         *
         * 結尾僅能推入一次，重複推入會觸發 push-after-EOF 錯誤。
         */
        this.endPushed = false;
        /**
         * 串流選項
         */
        this.options = {
            /**
             * 每次讀取操作的區塊大小
             */
            readChunk: 1024,
        };
        this.path = file;
        if (typeof file === 'number') {
            this.fd = file;
        }
        else {
            if (typeof file == 'string') {
                this.path = (0, path_1.resolve)(file);
            }
            this.fd = (0, fs_1.openSync)(this.path, this.flags);
        }
        /** 以暫停狀態啟動，等待 run() 方法被呼叫 */
        this.pause();
    }
    /**
     * 內部讀取方法
     *
     * 同步讀取檔案中的所有資料。
     * 此方法會被串流機制呼叫，將資料推入串流佇列。
     *
     * @override
     * @param {number} size - 建議的讀取大小
     * @returns {Buffer} 讀取的資料
     */
    _read(size) {
        /** 結尾已推入後不再讀取，避免重複推入 */
        if (this.endPushed) {
            return null;
        }
        let buffers = [];
        let bytesRead;
        /** 以區塊為單位讀取所有資料 */
        do {
            bytesRead = this.__read(size);
            if (bytesRead !== null) {
                buffers.push(bytesRead);
            }
        } while (bytesRead !== null);
        let bufferData = Buffer.concat(buffers);
        this.push(bufferData);
        /**
         * 讀取迴圈僅在到達 EOF 時退出，故資料推入後即結束串流：
         * 逐行串流藉此關閉並觸發完成回呼，同步載入的完成契約方能成立
         */
        this.endPushed = true;
        this.push(null);
        return bufferData;
    }
    /**
     * 低階讀取方法
     *
     * 從檔案讀取單一區塊的資料。
     * 此方法執行實際的檔案讀取操作。
     *
     * @param {number} size - 建議的讀取大小
     * @returns {Buffer | null} 讀取的資料，若到達 EOF 則返回 null
     */
    __read(size) {
        /** 建立讀取用的緩衝區 */
        //let readBuffer = new Buffer(this.options.readChunk);
        let readBuffer = Buffer.alloc(this.options.readChunk);
        let bytesRead = (0, fs_1.readSync)(this.fd, readBuffer, 0, this.options.readChunk, this.bytesRead);
        /** 檢查是否到達檔案結尾 */
        if (bytesRead === 0) {
            this.fdEnd = true;
            return null;
        }
        this.bytesRead += bytesRead;
        /** 若為部分讀取，裁切緩衝區至實際讀取大小 */
        if (bytesRead < this.options.readChunk) {
            this.fdEnd = true;
            readBuffer = readBuffer.slice(0, bytesRead);
        }
        return readBuffer;
    }
    /**
     * 執行串流
     *
     * 啟動同步讀取程序。
     * 發出 'ready' 事件並讀取所有資料直到 EOF。
     *
     * @returns {this} 返回此實例
     */
    run() {
        this.resume();
        this.emit('ready', this);
        let i = 0;
        /** 持續讀取直到檔案結尾 */
        while (!this.fdEnd) {
            let k = this.read();
        }
        //let bufferData = this.__read(this.options.readChunk);
        //this.emit('data', bufferData);
        return this;
    }
}
exports.ReadableSync = ReadableSync;
exports.default = createLoadStreamSync;
//# sourceMappingURL=sync.js.map