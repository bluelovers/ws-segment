"use strict";
/**
 * 分隔詞 (Stopword, Separator) 載入器模組
 *
 * 用於載入分隔詞字典檔案，
 * 每行內容會在加入字典前進行修剪。
 *
 * Created by user on 2018/4/14/014.
 *
 * @module @novel-segment/loader-stopword
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Loader = exports.stringifyLine = exports.parseLine = exports.loadStreamSync = exports.loadStream = exports.loadSync = exports.load = void 0;
const dict_loader_core_1 = require("@novel-segment/dict-loader-core");
/**
 * 分隔詞載入器實例
 *
 * 已配置分隔詞載入功能的載入器實例，包含修剪功能。
 */
const libLoader = new dict_loader_core_1.LoaderClass({
    /**
     * 解析一行
     *
     * 過濾後直接返回該行內容。
     */
    parseLine(input) {
        return input;
    },
    /**
     * 過濾一行
     *
     * 修剪該行的空白字元。
     */
    filter(input) {
        return input.trim();
    },
});
/**
 * 非同步載入分隔詞字典
 */
exports.load = libLoader.load;
/**
 * 同步載入分隔詞字典
 */
exports.loadSync = libLoader.loadSync;
/**
 * 以串流方式載入分隔詞字典
 */
exports.loadStream = libLoader.loadStream;
/**
 * 以同步串流方式載入分隔詞字典
 */
exports.loadStreamSync = libLoader.loadStreamSync;
/**
 * 解析單行
 */
exports.parseLine = libLoader.parseLine;
/**
 * 字串化資料行
 */
exports.stringifyLine = libLoader.stringifyLine;
/**
 * 載入器實例
 */
exports.Loader = libLoader;
exports.default = libLoader.load;
//# sourceMappingURL=index.js.map