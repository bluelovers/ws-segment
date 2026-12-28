'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var segment = require('@novel-segment/loaders/segment');
var loaderLine = require('@novel-segment/loader-line');
var arrayHyperUnique = require('array-hyper-unique');

const USE_CJK_MODE = 2;
let EnumLineType = /*#__PURE__*/function (EnumLineType) {
  EnumLineType[EnumLineType["BASE"] = 0] = "BASE";
  EnumLineType[EnumLineType["COMMENT"] = 1] = "COMMENT";
  /** 標籤註解行類型，包含特殊標籤如 @todo 或格式說明 */
  EnumLineType[EnumLineType["COMMENT_TAG"] = 2] = "COMMENT_TAG";
  return EnumLineType;
}({});
/**
 * 將字典行列表轉換為字串陣列
 *
 * 從行資料中提取原始行字串，並可選擇是否進行唯一化處理。
 *
 * @template T - 行資料類型，繼承自 ILoadDictFileRow
 * @param {T[]} list - 要處理的行資料陣列
 * @param {object} [options] - 選項物件
 * @param {boolean} [options.disableUnique] - 是否停用唯一化處理
 * @returns {string[]} 行字串陣列
 */
function stringifyHandleDictLinesList(list, options) {
  let lines = list.map(v => v.line);
  if (options !== null && options !== void 0 && options.disableUnique) {
    return lines;
  }
  return arrayHyperUnique.array_unique(lines);
}
/**
 * 處理字典行資料
 *
 * 將原始字典行資料解析為結構化格式，並可透過回呼函式進行過濾處理。
 *
 * @template T - 行資料類型，繼承自 ILoadDictFileRow
 * @param {IDict} lines - 字典行資料物件
 * @param {IFnHandleDictLines<T>} fn - 處理每一行的回呼函式，返回 true 保留該行
 * @param {IOptionsHandleDictLines<IUnpackRowData<T>>} options - 處理選項，包含解析函式
 * @returns {T[]} 處理後的行資料陣列
 */
function handleDictLines(lines, fn, options) {
  if (!lines) {
    return [];
  }
  const {
    parseFn
  } = options;
  return lines.reduce(function (a, line, index) {
    let bool;
    let data = parseFn(line);
    let cur = {
      data,
      line,
      index
    };
    if (fn) {
      // @ts-ignore
      bool = fn(a, cur);
    } else {
      bool = true;
    }
    if (bool) {
      a.push(cur);
    }
    return a;
  }, []);
}
/**
 * 載入字典檔案
 *
 * 非同步載入字典檔案並解析為結構化的行資料陣列。
 *
 * @template T - 行資料類型，繼承自 ILoadDictFileRow
 * @param {string} file - 字典檔案路徑
 * @param {IFnHandleDictLines<T>} [fn] - 處理每一行的回呼函式
 * @param {IOptionsHandleDictLinesPartial<IUnpackRowData<T>>} [options] - 處理選項
 * @returns {BluebirdPromise<T[]>} 解析後的行資料陣列 Promise
 */
function loadDictFile(file, fn, options) {
  options = options || {};
  // @ts-ignore
  const parseFn = options.parseFn = options.parseFn || segment.parseLine;
  return loaderLine.load(file).then(function (b) {
    return handleDictLines(b, fn, {
      parseFn
    });
  });
}
/**
 * 檢查行類型
 *
 * 分析行字串以判斷其類型（基礎行、註解行或標籤註解行）。
 *
 * @param {string} line - 要檢查的行字串
 * @returns {EnumLineType} 行類型列舉值
 */
function chkLineType(line) {
  let ret = EnumLineType.BASE;
  if (line.indexOf('//') == 0) {
    ret = EnumLineType.COMMENT;
    /** 檢查是否包含特殊標籤如 @todo 或格式說明 */
    if (/^\/\/ +(?:\@todo|格式\:)/i.test(line)) {
      ret = EnumLineType.COMMENT_TAG;
    }
  }
  return ret;
}

exports.EnumLineType = EnumLineType;
exports.USE_CJK_MODE = USE_CJK_MODE;
exports.chkLineType = chkLineType;
exports.handleDictLines = handleDictLines;
exports.loadDictFile = loadDictFile;
exports.stringifyHandleDictLinesList = stringifyHandleDictLinesList;
//# sourceMappingURL=index.cjs.development.cjs.map
