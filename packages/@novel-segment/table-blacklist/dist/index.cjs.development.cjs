'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var tableLine = require('@novel-segment/table-line');
var types = require('@novel-segment/types');

/**
 * 黑名單表格類別
 *
 * 繼承自 TableDictLine，用於儲存需要被過濾或排除的詞語。
 * 黑名單中的詞語在分詞過程中會被標記或移除。
 *
 * @example
 * ```typescript
 * const blacklist = new TableDictBlacklist();
 * blacklist.add(['敏感詞', '不當用語']);
 * if (blacklist.exists('敏感詞')) {
 *   // 處理黑名單詞語 / Handle blacklisted word
 * }
 * ```
 */
class TableDictBlacklist extends tableLine.TableDictLine {
  static type = types.EnumDictDatabase.BLACKLIST;
  /**
   * 建構函式
   *
   * 初始化黑名單表格實例。
   *
   * @param {string} [type] - 表格類型識別碼，預設為 TableDictBlacklist.type
   * @param {IOptions} [options] - 表格選項
   * @param {...any} argv - 其他參數
   */
  constructor(type = TableDictBlacklist.type, options, ...argv) {
    super(type, options, ...argv);
  }
}

exports.TableDictBlacklist = TableDictBlacklist;
exports.default = TableDictBlacklist;
//# sourceMappingURL=index.cjs.development.cjs.map
