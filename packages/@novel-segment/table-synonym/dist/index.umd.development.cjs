(function (global, factory) {
	typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@novel-segment/table-synonym-pangu')) :
	typeof define === 'function' && define.amd ? define(['exports', '@novel-segment/table-synonym-pangu'], factory) :
	(global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.NovelSegmentTableSynonym = {}, global.tableSynonymPangu));
})(this, (function (exports, tableSynonymPangu) { 'use strict';

	/**
	 * 同義詞表格類別
	 *
	 * 請注意：這與原版 node-segment 的格式不同。
	 *
	 * 原版格式：一對一 => 錯字,正字
	 *
	 * 此類別格式：一對多，順序與原版相反 => 正字,錯字,...以逗號分隔更多字
	 *
	 * 支援將一個正確詞語對應到多個同義詞/變體詞，適用於：
	 * - 簡繁轉換對應
	 * - 錯字校正
	 * - 同義詞替換
	 *
	 * @example
	 * ```typescript
	 * const synonymTable = new TableDictSynonym();
	 * // 正字為「臺灣」，對應到「台灣」、「台湾」等變體
	 * synonymTable.add(['臺灣', '台灣', '台湾']);
	 * ```
	 */
	class TableDictSynonym extends tableSynonymPangu.TableDictSynonymPanGu {
	  /**
	   * 建構函式
	   *
	   * 初始化同義詞表格實例。
	   *
	   * @param {string} [type] - 表格類型識別碼，預設為 TableDictSynonym.type
	   * @param {IOptionsTableDictSynonym} [options] - 表格選項
	   * @param {...any} argv - 其他參數
	   */
	  constructor(type = TableDictSynonym.type, options, ...argv) {
	    super(type, options, ...argv);
	  }
	  /**
	   * 新增同義詞對應
	   *
	   * 新增一對多的同義詞對應關係。
	   * 陣列第一個元素為正字（主鍵），後續元素為變體詞。
	   *
	   * @param {ArrayTwoOrMore<string>} data - 同義詞對應陣列，至少需兩個元素
	   * @param {boolean} [skipExists] - 若變體詞已存在則跳過
	   * @param {boolean} [forceOverwrite] - 強制覆寫已存在的對應
	   * @returns {this} 返回實例以支援鏈式呼叫
	   * @throws {TypeError} 當輸入格式不正確時拋出錯誤
	   */
	  add(data, skipExists, forceOverwrite) {
	    var _self$TABLE, _self$TABLE$w, _this$options$skipExi;
	    if (!Array.isArray(data) || data.length < 2) {
	      throw new TypeError(JSON.stringify(data));
	    }
	    const w = this._trim(data.shift());
	    if (!w.length) {
	      throw new TypeError(JSON.stringify(data));
	    }
	    const self = this;
	    (_self$TABLE$w = (_self$TABLE = self.TABLE2)[w]) !== null && _self$TABLE$w !== void 0 ? _self$TABLE$w : _self$TABLE[w] = [];
	    forceOverwrite !== null && forceOverwrite !== void 0 ? forceOverwrite : forceOverwrite = this.options.forceOverwrite;
	    skipExists !== null && skipExists !== void 0 ? skipExists : skipExists = (_this$options$skipExi = this.options.skipExists) !== null && _this$options$skipExi !== void 0 ? _this$options$skipExi : true;
	    data.forEach(function (bw, index) {
	      bw = self._trim(bw);
	      if (!bw.length) {
	        if (index === 0) {
	          throw new TypeError();
	        }
	        return;
	      }
	      if (!forceOverwrite && (skipExists && self.exists(bw) || bw in self.TABLE2)) {
	        return;
	      }
	      self.TABLE2[w].push(bw);
	      self._add(bw, w);
	    });
	    return this;
	  }
	}

	exports.TableDictSynonym = TableDictSynonym;
	exports.default = TableDictSynonym;

	Object.defineProperty(exports, '__esModule', { value: true });

}));
//# sourceMappingURL=index.umd.development.cjs.map
