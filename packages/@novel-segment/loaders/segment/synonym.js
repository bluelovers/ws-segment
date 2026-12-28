"use strict";
/**
 * 同義詞字典載入器模組 (Synonym Dictionary Loader)
 *
 * 提供同義詞字典檔案的載入功能。
 * 字典格式為以逗號分隔的同義詞列表。
 *
 * 格式範例：
 * - 詞彙1,詞彙2,詞彙3
 *
 * @module @novel-segment/loaders/segment/synonym
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Loader = exports.serialize = exports.stringifyLine = exports.parseLine = exports.loadStreamSync = exports.loadStream = exports.loadSync = exports.load = void 0;
const dict_loader_core_1 = require("@novel-segment/dict-loader-core");
/**
 * 同義詞字典載入器實例
 *
 * 使用 LoaderClass 配置的同義詞字典格式載入器。
 */
const libLoader = new dict_loader_core_1.LoaderClass({
    /**
     * 解析一行字典
     *
     * 將逗號分隔的行解析為同義詞陣列。
     * 每行必須包含至少兩個詞彙。
     *
     * @param {string} input - 原始行資料
     * @returns {IDictRow} 解析後的行資料
     * @throws {ReferenceError} 當行格式無效時
     */
    parseLine(input) {
        let ret = input
            .replace(/^\s+|\s+$/, '')
            .split(',');
        if (ret.length < 2) {
            throw new ReferenceError(`${input}`);
        }
        return ret.map(function (s) {
            s = s
                .replace(/^\s+|\s+$/, '')
                .trim();
            if (s == '') {
                throw new ReferenceError(`${input}`);
            }
            return s;
        });
    },
    /**
     * 過濾行
     *
     * 移除 BOM、修剪空白，並跳過註解行。
     *
     * @param {string} line - 原始行資料
     * @returns {string | undefined} 過濾後的行，或 undefined 表示跳過
     */
    filter(line) {
        line = line
            .replace(/\uFEFF/g, '')
            .trim()
            .replace(/^\s+|\s+$/, '');
        /** 跳過空行與註解行（以 // 開頭） */
        if (line && line.indexOf('\/\/') != 0) {
            return line;
        }
    },
});
/**
 * 非同步載入同義詞字典
 */
exports.load = libLoader.load;
/**
 * 同步載入同義詞字典
 */
exports.loadSync = libLoader.loadSync;
/**
 * 非同步載入同義詞字典串流
 */
exports.loadStream = libLoader.loadStream;
/**
 * 同步載入同義詞字典串流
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
//# sourceMappingURL=synonym.js.map