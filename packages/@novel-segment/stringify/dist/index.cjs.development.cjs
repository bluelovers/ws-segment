'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

/**
 * 字串化模組
 *
 * 提供將斷詞結果轉換為字串的功能。
 * 支援將詞詞物件 (IWord) 陣列或字串陣列轉換為純文字。
 *
 * @module @novel-segment/stringify
 */

/**
 * 將詞詞陣列轉換為字串陣列
 *
 * 將斷詞結果中的每個項目轉換為對應的字串。
 * 若項目為字串則直接返回；若為詞詞物件則取其 w 屬性（詞彙內容）。
 *
 * @param {IStringifyWordInput} words - 斷詞結果陣列
 * @param {...any[]} argv - 額外參數（保留供擴充使用）
 * @returns {string[]} 字串陣列
 * @throws {TypeError} 當項目不是有效的斷詞結果時拋出
 */
function stringifyList(words, ...argv) {
  return words.map(function (item) {
    if (typeof item === 'string') {
      return item;
    } else if ('w' in item) {
      return item.w;
    } else {
      throw new TypeError(`not a valid segment result list`);
    }
  });
}
/**
 * 將斷詞陣列連接成字串
 *
 * 将单词数组连接成字符串。
 * 將斷詞結果轉換為連續的文字字串，用於顯示或比對。
 *
 * @param {IStringifyWordInput} words - 断词结果数组
 * @param {...any[]} argv - 額外參數（保留供擴充使用）
 * @returns {string} 連接後的字串
 */
function stringify(words, ...argv) {
  return stringifyList(words, ...argv).join('');
}

exports.default = stringify;
exports.stringify = stringify;
exports.stringifyList = stringifyList;
//# sourceMappingURL=index.cjs.development.cjs.map
