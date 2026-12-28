'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var utilCompare = require('@novel-segment/util-compare');
var loaderLine = require('@novel-segment/loader-line');
var util = require('@novel-segment/util');
var segment = require('@novel-segment/loaders/segment');

/**
 * 排序字典行
 *
 * 將原始字典行陣列解析、過濾並排序為結構化的字典表格資料。
 *
 * @param {string[]} lines - 原始字典行字串陣列
 * @param {string} [file] - 來源檔案路徑（選填）
 * @param {IOptions} [options] - 排序選項
 * @returns {IHandleDictTable[]} 排序後的字典表格資料陣列
 */
function sortLines(lines, file, options) {
  var _options$cbIgnore;
  const cbIgnore = (_options$cbIgnore = options === null || options === void 0 ? void 0 : options.cbIgnore) !== null && _options$cbIgnore !== void 0 ? _options$cbIgnore : () => {};
  const list = utilCompare.handleDictLines(lines, function (list, cur) {
    cur.file = file;
    let [w, p, f] = cur.data;
    let cjk_id = util.getCjkName(w, utilCompare.USE_CJK_MODE);
    cur.cjk_id = cjk_id;
    cur.line_type = utilCompare.chkLineType(cur.line);
    if (cur.line_type === utilCompare.EnumLineType.COMMENT) {
      cbIgnore(cur);
      return false;
    }
    return true;
  }, {
    // @ts-ignore
    parseFn: segment.parseLine
  });
  return SortList(list);
}
/**
 * 載入並排序字典檔案
 *
 * 非同步載入字典檔案，並將其內容排序為結構化的字典表格資料。
 *
 * @param {string} file - 字典檔案路徑
 * @param {IOptions} [options] - 排序選項
 * @returns {Promise<IHandleDictTable[]>} 排序後的字典表格資料陣列 Promise
 */
function loadFile(file, options) {
  return loaderLine.load(file).then(lines => sortLines(lines, file, options));
}
/**
 * 排序字典表格列表
 *
 * 根據 CJK 字元順序及原始索引位置對字典表格資料進行排序。
 * 排序規則：
 * 1. 標籤註解行（COMMENT_TAG）依原始索引順序排列
 * 2. 一般註解行（COMMENT）依原始索引順序排列
 * 3. 基礎行（BASE）依 CJK 字元順序排序，相同時依原始索引排序
 *
 * @template T - 行資料類型，繼承自 ILoadDictFileRow2
 * @param {T[]} ls - 待排序的列表
 * @returns {T[]} 排序後的列表
 */
function SortList(ls) {
  return ls.sort(function (a, b) {
    if (a.line_type === utilCompare.EnumLineType.COMMENT_TAG || b.line_type === utilCompare.EnumLineType.COMMENT_TAG) {
      return a.index - b.index;
    } else if (a.line_type === utilCompare.EnumLineType.COMMENT || b.line_type === utilCompare.EnumLineType.COMMENT) {
      return a.index - b.index;
    }
    let ret = util.zhDictCompare(a.cjk_id, b.cjk_id) || a.index - b.index || 0;
    return ret;
  });
}

exports.SortList = SortList;
exports.default = sortLines;
exports.loadFile = loadFile;
exports.sortLines = sortLines;
//# sourceMappingURL=index.cjs.development.cjs.map
