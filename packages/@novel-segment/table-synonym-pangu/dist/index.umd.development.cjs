(function (global, factory) {
	typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@novel-segment/table-core-abstract'), require('@novel-segment/types')) :
	typeof define === 'function' && define.amd ? define(['exports', '@novel-segment/table-core-abstract', '@novel-segment/types'], factory) :
	(global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.NovelSegmentTableSynonymPangu = {}, global.tableCoreAbstract, global.types));
})(this, (function (exports, tableCoreAbstract, types) { 'use strict';

	/**
	 * 盤古同義詞表格類別 (Pangu Synonym Table)
	 *
	 * 原版 node-segment 的格式，實作一對一的同義詞對應。
	 * 格式為 [錯字, 正字]，將錯字對應到正確的字詞。
	 *
	 * 此類別已標記為廢棄，建議使用 TableDictSynonym 類別，
	 * 其支援一對多的同義詞對應，功能更為完整。
	 *
	 * @deprecated 建議使用 TableDictSynonym 類別
	 *
	 * @example
	 * ```typescript
	 * const synonymTable = new TableDictSynonymPanGu();
	 * synonymTable.add(['台灣', '臺灣']); // 台灣 -> 臺灣
	 * ```
	 */
	class TableDictSynonymPanGu extends tableCoreAbstract.AbstractTableDictCore {
	  static type = types.EnumDictDatabase.SYNONYM;
	  /**
	   * 建構函式
	   *
	   * 初始化盤古同義詞表格實例。
	   *
	   * @param {string} [type] - 表格類型識別碼，預設為 TableDictSynonymPanGu.type
	   * @param {IOptions} [options] - 表格選項
	   * @param {...any} argv - 其他參數
	   */
	  constructor(type = TableDictSynonymPanGu.type, options, ...argv) {
	    super(type, options, ...argv);
	  }
	  /**
	   * 新增同義詞對應
	   *
	   * 新增一對一的同義詞對應關係。
	   * 輸入格式為 [原詞, 對應詞]，長度必須為 2。
	   *
	   * @param {[string, string] & string[]} data - 同義詞對應陣列
	   * @param {boolean} [skipExists] - 若原詞已存在則跳過
	   * @returns {this} 返回實例以支援鏈式呼叫
	   * @throws {TypeError} 當輸入格式不正確時拋出錯誤
	   */
	  add(data, skipExists) {
	    var _data$;
	    if (!Array.isArray(data) || data.length !== 2) {
	      throw new TypeError(JSON.stringify(data));
	    }
	    data[0] = this._trim(data[0]);
	    if (!((_data$ = data[0]) !== null && _data$ !== void 0 && _data$.length)) {
	      throw new TypeError(JSON.stringify(data));
	    }
	    data[1] = this._trim(data[1]);
	    if (skipExists && this.exists(data[0])) {
	      return this;
	    }
	    this._add(data[0], data[1]);
	    return this;
	  }
	  /**
	   * 內部新增方法
	   *
	   * 實際執行將同義詞對應加入表格的邏輯。
	   * 若原詞與對應詞相同，則不加入。
	   * 若存在雙向對應（A->B 且 B->A），則移除反向對應以避免循環。
	   *
	   * @protected
	   * @param {string} n1 - 原詞
	   * @param {string} n2 - 對應詞
	   */
	  _add(n1, n2) {
	    if (n1 !== n2) {
	      this.TABLE[n1] = n2;
	    }
	    if (this.TABLE[n2] === n1) {
	      delete this.TABLE[n2];
	    }
	  }
	  /**
	   * 內部字串修剪方法
	   *
	   * 移除字串前後的空白字元。
	   *
	   * @protected
	   * @param {string} s - 要修剪的字串
	   * @returns {string} 修剪後的字串
	   */
	  _trim(s) {
	    return s.replace(/^\s+|\s+$/g, '').trim();
	  }
	}

	exports.TableDictSynonymPanGu = TableDictSynonymPanGu;
	exports.default = TableDictSynonymPanGu;

	Object.defineProperty(exports, '__esModule', { value: true });

}));
//# sourceMappingURL=index.umd.development.cjs.map
