"use strict";
/**
 * OpenCC 字典載入器模組 (OpenCC Dictionary Loader)
 *
 * 提供 OpenCC（開放中文轉換）格式字典檔案的載入功能。
 * OpenCC 字典格式為以 Tab 分隔的詞彙對應表。
 *
 * 格式範例：
 * - 詞彙1	詞彙2	（以 Tab 分隔）
 *
 * @module @novel-segment/loaders/opencc
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Loader = exports.serialize = exports.stringifyLine = exports.parseLine = exports.loadStreamSync = exports.loadStream = exports.loadSync = exports.load = void 0;
const dict_loader_core_1 = require("@novel-segment/dict-loader-core");
/**
 * OpenCC 字典載入器實例
 *
 * 使用 LoaderClass 配置的 OpenCC 格式載入器。
 */
const libLoader = new dict_loader_core_1.LoaderClass({
    /**
     * 解析一行字典
     *
     * 將 Tab 分隔的行解析為字串陣列。
     *
     * @param {string} input - 原始行資料
     * @returns {IDictRow} 解析後的行資料
     * @throws {Error} 當行格式無效（少於 2 個元素）時
     */
    parseLine(input) {
        let data = input.split(/\t/);
        if (data.length < 2) {
            throw new Error();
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
        return input.trim();
    },
});
/**
 * 非同步載入 OpenCC 字典
 */
exports.load = libLoader.load;
/**
 * 同步載入 OpenCC 字典
 */
exports.loadSync = libLoader.loadSync;
/**
 * 非同步載入 OpenCC 字典串流
 */
exports.loadStream = libLoader.loadStream;
/**
 * 同步載入 OpenCC 字典串流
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
//# sourceMappingURL=index.js.map