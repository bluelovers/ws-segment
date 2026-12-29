"use strict";
/**
 * 非同步串流載入器模組 (Asynchronous Stream Loader)
 *
 * 提供字典檔案的非同步串流載入功能。
 * 此模組是字典載入器的核心元件，用於高效處理大型字典檔案。
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.createLoadStreamBy = createLoadStreamBy;
exports.createLoadStream = createLoadStream;
const line_1 = require("./line");
const lru_1 = require("./lru");
/**
 * 以指定的逐行串流工廠建立載入串流
 *
 * 套用未提供時的預設處理器，並掛上完成回呼的關閉處理器；
 * 非同步與同步載入串流共用此建立流程，差異僅在逐行串流的來源。
 *
 * @template T - 資料類型
 * @template TSource - 來源類型，由逐行串流工廠解讀
 * @param {TSource} source - 行來源
 * @param {ILoadStreamOptions<T>} options - 載入串流選項
 * @param {Function} fnCreateStreamLine - 逐行串流工廠函式
 * @returns {IStreamLineWithValue<T>} 帶值的串流
 */
function createLoadStreamBy(source, options, fnCreateStreamLine) {
    /**
     * 本次載入的執行期物件：優先採用呼叫端注入的實例，
     * 讓載入器與串流層共享同一份跨行狀態
     */
    const runtime = options.runtime = options.runtime || {};
    /** 預設的就緒處理器：初始化值陣列 */
    options.onready = options.onready || function (src, ...argv) {
        // @ts-ignore
        this['value'] = this['value'] || [];
    };
    /** 預設的資料處理器：將資料推入值陣列 */
    options.ondata = options.ondata || function (data) {
        // @ts-ignore
        this['value'] = this['value'] || [];
        // @ts-ignore
        const value = this['value'];
        value.push(data);
        /** 提供保留策略時，逾越極限即由最舊一端剪裁回上限，使 value 有界 */
        if (options.valueRetention && (0, lru_1.shouldTrimBounded)(value.length, options.valueRetention)) {
            /**
             * 單次移除多餘項目：多次 shift 各自重搬整個陣列，
             * 成本為多餘項目數 × 陣列長度，而 splice 只搬一次
             */
            value.splice(0, value.length - options.valueRetention.limit);
        }
    };
    /** 未提供轉換函式時原樣保留每行資料 */
    const mapperFn = options.mapper || function (data, self, runtime) {
        return data;
    };
    let stream;
    /**
     * 工廠回傳的 IStreamLine 未宣告可迭代性（執行期為可讀的轉換串流），
     * 於此收窄為掛載 value 之後的帶值串流
     */
    stream = fnCreateStreamLine(source, function (line) {
        /**
         * 以 (line, self, runtime) 呼叫來源轉換函式，
         * 使 hook 得以取得所屬串流與共享的執行期狀態
         */
        return mapperFn(line, stream, runtime);
    }, {
        onready: options.onready,
        ondata: options.ondata,
        /**
         * 關閉處理器：以已載入的資料呼叫回呼函式
         */
        onclose() {
            if (options.callback) {
                options.callback.call(this, null, stream.value, stream);
            }
        },
    });
    /** 掛載執行期物件，供完成回呼於載入完成後取用 */
    // @ts-ignore
    stream['pipeRuntime'] = runtime;
    return stream;
}
/**
 * 建立載入串流
 *
 * 建立一個可讀串流，載入資料並收集解析後的資料。
 * 此函式是字典載入器的主要進入點，用於非同步載入字典。
 *
 * @template T - 資料類型
 * @param {ILineInput} file - 檔案路徑或可讀串流
 * @param {ILoadStreamOptions<T>} options - 載入串流選項
 * @returns {IStreamLineWithValue<T>} 帶值的串流
 */
function createLoadStream(file, options = {}) {
    return createLoadStreamBy(file, options, line_1.createStreamLine);
}
exports.default = createLoadStream;
//# sourceMappingURL=stream.js.map