"use strict";
/**
 * 結巴格式字典載入器模組 (Jieba Format Dictionary Loader)
 *
 * 提供結巴（jieba）格式字典檔案的載入功能。
 * 結巴字典格式為：詞語 [詞頻] [詞性標記]
 *
 * 格式範例：
 * - 云计算          （僅詞語）
 * - 蓝翔 nz         （詞語 + 詞性）
 * - 区块链 10 nz    （詞語 + 詞頻 + 詞性）
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseLine = parseLine;
exports.load = load;
exports.loadSync = loadSync;
exports._createStream = _createStream;
exports.loadStream = loadStream;
exports.loadStreamSync = loadStreamSync;
const tslib_1 = require("tslib");
const line_1 = require("@novel-segment/stream-loader-core/line");
const stream_1 = tslib_1.__importDefault(require("@novel-segment/stream-loader-core/stream"));
const sync_1 = tslib_1.__importDefault(require("@novel-segment/stream-loader-core/sync"));
/**
 * 解析結巴格式的一行字典
 *
 * 將結巴格式的字典行解析為結構化資料。
 * 支援三種格式：詞語、詞語+詞性、詞語+詞頻+詞性。
 *
 * @param {string} input - 原始行資料
 * @returns {IDictRow} 解析後的行資料
 * @throws {ReferenceError} 當行格式無效時
 *
 * @example
 * parseLine('云计算');        // ['云计算', undefined, undefined]
 * parseLine('蓝翔 nz');       // ['蓝翔', undefined, 'nz']
 * parseLine('区块链 10 nz');  // ['区块链', 10, 'nz']
 */
function parseLine(input) {
    let [str, n, s] = input
        .replace(/^\s+|\s+$/, '')
        .split(/\s+/g);
    if (n === '') {
        n = undefined;
    }
    if (s === '') {
        s = undefined;
    }
    if (typeof s == 'undefined' || s == '') {
        if (typeof n == 'string' && !/^\d+(?:\.\d+)?$/.test(n)) {
            [n, s] = [undefined, n];
        }
    }
    if (typeof n == 'string') {
        // @ts-ignore
        n = Number(n);
    }
    if (!str) {
        throw new ReferenceError(`${input}`);
    }
    return [str, n, s];
}
/**
 * 非同步載入結巴格式字典
 *
 * @param {string} file - 字典檔案路徑
 * @returns {Bluebird<IDict>} Promise 包裝的字典資料
 */
function load(file) {
    return (0, line_1.wrapStreamToPromise)(loadStream(file))
        .then(function (stream) {
        return stream.value;
    });
}
/**
 * 同步載入結巴格式字典
 *
 * @param {string} file - 字典檔案路徑
 * @returns {IDict} 字典資料
 */
function loadSync(file) {
    return loadStreamSync(file).value;
}
/**
 * 建立載入串流的內部實作
 *
 * @template T - 字典類型
 * @param {typeof createLoadStream} fnStream - 串流建立函式
 * @param {string} file - 檔案路徑
 * @param {ICallback<T>} [callback] - 完成回呼
 * @returns {IStreamLineWithValue<T>} 帶值的串流
 */
function _createStream(fnStream, file, callback) {
    return fnStream(file, {
        callback,
        mapper(line) {
            if (line) {
                return parseLine(line);
            }
        },
    });
}
/**
 * 非同步載入結巴格式字典串流
 *
 * @param {string} file - 字典檔案路徑
 * @param {ICallback<IDict>} [callback] - 完成回呼
 * @returns {IStreamLineWithValue<IDict>} 帶值的串流
 */
function loadStream(file, callback) {
    return _createStream(stream_1.default, file, callback);
}
/**
 * 同步載入結巴格式字典串流
 *
 * @param {string} file - 字典檔案路徑
 * @param {ICallback<IDict>} [callback] - 完成回呼
 * @returns {IStreamLineWithValue<IDict>} 帶值的串流
 */
function loadStreamSync(file, callback) {
    return _createStream(sync_1.default, file, callback);
}
exports.default = load;
//# sourceMappingURL=index.js.map