"use strict";
/**
 * OpenCC 方案字典載入器模組 (OpenCC Scheme Dictionary Loader)
 *
 * 提供 OpenCC 方案格式字典檔案的載入功能。
 * 方案格式支援一對多的詞彙對應，並可包含額外的方案資訊。
 *
 * 格式範例：
 * - 詞彙	對應詞1 對應詞2	方案名稱
 * - 詞彙	對應詞1 對應詞2
 *
 * @module @novel-segment/loaders/opencc/scheme
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Loader = exports.serialize = exports.stringifyLine = exports.parseLine = exports.loadStreamSync = exports.loadStream = exports.loadSync = exports.load = void 0;
const dict_loader_core_1 = require("@novel-segment/dict-loader-core");
/**
 * OpenCC 方案字典載入器實例
 *
 * 使用 LoaderClass 配置的 OpenCC 方案格式載入器。
 */
const libLoader = new dict_loader_core_1.LoaderClass({
    /**
     * 解析一行字典
     *
     * 將 Tab 分隔的行解析為結構化資料。
     * 第二欄位以空白分隔為陣列。
     *
     * @param {string} input - 原始行資料
     * @returns {IDictRow} 解析後的行資料
     */
    parseLine(input) {
        let data = input
            .replace(/^\s+|\s+$/, '')
            .split(/\t/);
        if (data.length > 1) {
            /**
             * 將第二欄位以空白分隔為陣列
             */
            // @ts-ignore
            data[1] = (data[1] || '').trim().split(/\s+/);
        }
        if (data.length > 2) {
            /** 保留第三欄位作為方案名稱 */
            data[2] = (data[2] || '').toString().trim();
        }
        return data;
    },
    /**
     * 過濾行
     *
     * 移除行首尾空白。
     *
     * @param {string} input - 原始行資料
     * @returns {string} 過濾後的行
     */
    filter(input) {
        return input.trim().replace(/^\s+|\s+$/, '');
    },
});
/**
 * 非同步載入 OpenCC 方案字典
 */
exports.load = libLoader.load;
/**
 * 同步載入 OpenCC 方案字典
 */
exports.loadSync = libLoader.loadSync;
/**
 * 非同步載入 OpenCC 方案字典串流
 */
exports.loadStream = libLoader.loadStream;
/**
 * 同步載入 OpenCC 方案字典串流
 */
exports.loadStreamSync = libLoader.loadStreamSync;
/**
 * 解析單行
 */
exports.parseLine = libLoader.parseLine;
/**
 * 將資料行轉換回字串
 */
exports.stringifyLine = libLoader.stringifyLine;
/**
 * 序列化資料陣列
 */
exports.serialize = libLoader.serialize;
/**
 * 載入器實例
 */
exports.Loader = libLoader;
exports.default = libLoader.load;
//# sourceMappingURL=scheme.js.map