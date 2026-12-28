'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var crlfNormalize = require('crlf-normalize');
var debugColor2 = require('debug-color2');
var diff = require('diff');
var min = require('@lazy-cjk/zh-convert/min');
var stringify = require('@novel-segment/stringify');

/**
 * 列印美化差異比較結果
 *
 * 比較新舊文字內容，以色彩標記差異並輸出至主控台。
 * 同時會進行簡繁轉換比較，顯示簡體轉繁體後的差異。
 *
 * @param {ITextInput} text_old - 原始文字或斷詞結果
 * @param {ITextInput} text_new - 新文字或斷詞結果
 * @returns {Object} 包含比較結果的物件
 * @returns {string} .text_old - 標準化後的原始文字
 * @returns {string} .text_new - 標準化後的新文字
 * @returns {boolean} .changed - 是否有變更
 * @returns {string} .text_new2 - 簡轉繁後的新文字
 */
function printPrettyDiff(text_old, text_new) {
  text_old = crlfNormalize.crlf(stringify.stringify([text_old].flat()));
  text_new = crlfNormalize.crlf(stringify.stringify([text_new].flat()));
  const changed = text_old !== text_new;
  if (changed) {
    debugColor2.console.red(`changed: ${changed}`);
  }
  debugColor2.console.gray("------------------");
  if (changed) {
    debugColor2.console.success(diff_log(text_old, text_new));
  } else {
    debugColor2.console.log(text_new);
  }
  debugColor2.console.gray("------------------");
  const text_new2 = min.cn2tw_min(text_new);
  if (text_new !== text_new2) {
    debugColor2.console.log(diff_log(text_new, text_new2));
    debugColor2.console.gray("------------------");
  }
  return {
    text_old,
    text_new,
    changed,
    text_new2
  };
}
/**
 * 產生差異日誌字串
 *
 * 比較兩個字串的差異，產生帶有色彩標記的字串。
 * 使用 diff 套件進行字元級別的差異比對。
 *
 * @param {string} src_text - 來源文字
 * @param {string} new_text - 新文字
 * @returns {string} 帶有 ANSI 色彩碼的差異字串
 */
function diff_log(src_text, new_text) {
  let diff$1 = diff.diffChars(src_text, new_text);
  return debugColor2.chalkByConsole(function (chalk, _console) {
    let diff_arr = diff$1.reduce(function (a, part) {
      let color = part.added ? 'green' : part.removed ? 'red' : 'grey';
      let t = chalk[color](part.value);
      a.push(t);
      return a;
    }, []);
    return diff_arr.join('');
  });
}

exports.default = printPrettyDiff;
exports.diff_log = diff_log;
exports.printPrettyDiff = printPrettyDiff;
//# sourceMappingURL=index.cjs.development.cjs.map
