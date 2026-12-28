"use strict";
/**
 * 行式載入器 (Line Loader) 模組
 *
 * 用於載入簡單的文字檔案，每行作為獨立的項目。
 * 適用於載入每行一個詞條的簡單字典檔案。
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Loader = exports.serialize = exports.stringifyLine = exports.parseLine = exports.loadStreamSync = exports.loadStream = exports.loadSync = exports.load = void 0;
const dict_loader_core_1 = require("@novel-segment/dict-loader-core");
/**
 * 行式載入器實例
 *
 * 已配置為逐行載入的載入器實例。
 */
const libLoader = new dict_loader_core_1.LoaderClass({
    /**
     * 解析一行
     *
     * 直接返回該行內容，不進行任何轉換。
     */
    parseLine(input) {
        return input;
    }
});
/**
 * 非同步載入字典
 */
exports.load = libLoader.load;
/**
 * 同步載入字典
 */
exports.loadSync = libLoader.loadSync;
/**
 * 以串流方式載入字典
 */
exports.loadStream = libLoader.loadStream;
/**
 * 以同步串流方式載入字典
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
 * 序列化資料陣列
 */
exports.serialize = libLoader.serialize;
/**
 * 載入器實例
 */
exports.Loader = libLoader;
exports.default = libLoader.load;
//# sourceMappingURL=index.js.map