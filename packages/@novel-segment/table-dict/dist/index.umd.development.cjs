(function (global, factory) {
	typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@novel-segment/loaders/segment'), require('@lazy-cjk/zh-table-list/list'), require('@novel-segment/table-core-abstract')) :
	typeof define === 'function' && define.amd ? define(['exports', '@novel-segment/loaders/segment', '@lazy-cjk/zh-table-list/list', '@novel-segment/table-core-abstract'], factory) :
	(global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.NovelSegmentTableDict = {}, global.segment, global.list, global.tableCoreAbstract));
})(this, (function (exports, segment, list, tableCoreAbstract) { 'use strict';

	/**
	 * 檢查值是否非數字
	 *
	 * 型別守衛函式，判斷值是否為非數字類型或 NaN。
	 *
	 * @template T - 輸入值的類型
	 * @param {T} val - 要檢查的值
	 * @returns {boolean} 若非數字或 NaN 則返回 true
	 */
	function notNum(val) {
	  return typeof val !== 'number' || Number.isNaN(val);
	}
	/**
	 * 字典表格類別
	 *
	 * 主要的字典表格實作，用於儲存詞語及其詞性、詞頻等資訊。
	 * 支援自動簡繁轉換功能，可自動為詞語建立簡體、繁體、日文漢字等變體。
	 *
	 * @todo 掛接其他 dict
	 */
	class TableDict extends tableCoreAbstract.AbstractTableDictCore {
	  /**
	   * 檢查詞語是否存在於表格中
	   *
	   * 覆寫父類別方法，返回 ITableDictRow 類型。
	   *
	   * @override
	   * @param {IWord | IDictRow | string} data - 輸入資料
	   * @returns {ITableDictRow} 詞條資料
	   */
	  exists(data) {
	    return super.exists(data);
	  }
	  /**
	   * 內部輸入處理方法
	   *
	   * 將各種格式的輸入資料統一轉換為標準格式。
	   * 支援字串、陣列或 IWord 物件格式。
	   *
	   * @protected
	   * @param {IWord | IDictRow | string} data - 輸入資料
	   * @param {boolean} [skipExists] - 是否跳過查詢現有詞條以填充預設值
	   * @returns {{ data: { w: string, p: number, f: number }, plus: Array<string | number> }} 處理後的資料物件，包含詞語資料與額外欄位
	   */
	  __handleInput(data, skipExists) {
	    let w, p, f;
	    let plus;
	    if (typeof data === 'string') {
	      w = data;
	    } else if (Array.isArray(data)) {
	      [w, p, f, ...plus] = data;
	    } else {
	      ({
	        w,
	        p,
	        f
	      } = data);
	    }
	    if (typeof w !== 'string' || w === '') {
	      throw new TypeError(JSON.stringify(data));
	    }
	    if (!skipExists && (p === null || f === null)) {
	      let _orig = this.exists(w);
	      if (_orig) {
	        if (p === null) p = _orig.p;
	        if (f === null) f = _orig.f;
	      }
	    }
	    p = notNum(p) ? 0 : p;
	    f = notNum(f) ? 0 : f;
	    return {
	      data: {
	        w,
	        p,
	        f
	      },
	      plus
	    };
	  }
	  /**
	   * 新增詞語到表格
	   *
	   * 將詞語及其詞性、詞頻加入字典表格。
	   * 若啟用 autoCjk 選項，會自動建立簡繁轉換變體。
	   *
	   * 若未跳過查詢且詞性或詞頻為 null，則嘗試從現有詞條繼承值
	   * 此邏輯用於更新現有詞條時保留原有的詞性或詞頻值。
	   *
	   * 條件說明：
	   * - !skipExists: 允許查詢現有詞條（skipExists 為 false 或 undefined）
	   * - p === null: 詞性未提供（明確傳入 null）
	   * - f === null: 詞頻未提供（明確傳入 null）
	   *
	   * @param {IWord | IDictRow | string} data - 輸入資料
	   * @param {boolean} [skipExists] - 若詞語已存在則跳過
	   * @returns {this} 返回實例以支援鏈式呼叫
	   */
	  add(data, skipExists) {
	    let w, p, f;
	    {
	      let ret = this.__handleInput(data, skipExists);
	      ({
	        w,
	        p,
	        f
	      } = ret.data);
	    }
	    if (skipExists && this.exists(w)) {
	      return this;
	    }
	    this._add({
	      w,
	      p,
	      f,
	      s: true
	    });
	    let self = this;
	    /**
	     * 自動建立中日韓字元變體
	     *
	     * @todo 需要更聰明的作法 目前的做法實在太蠢
	     *
	     * @BUG 在不明原因下 似乎不會正確的添加每個項目 如果遇到這種情形請手動添加簡繁項目
	     */
	    if (this.options.autoCjk) {
	      let wa = list.textList(w);
	      wa.forEach(function (w2) {
	        if (w2 !== w && !self.exists(w2)) {
	          self._add({
	            w: w2,
	            p,
	            f
	          });
	        }
	      });
	    }
	    return this;
	  }
	  /**
	   * 內部新增方法
	   *
	   * 實際執行將詞語加入表格的邏輯。
	   * 同時更新主字典表格與二維字典表格。
	   *
	   * @protected
	   * @param {Object} param0 - 詞條參數
	   * @param {string} param0.w - 詞語
	   * @param {number} param0.p - 詞性
	   * @param {number} param0.f - 詞頻
	   * @param {boolean} [param0.s] - 同步標記
	   */
	  _add({
	    w,
	    p,
	    f,
	    s
	  }) {
	    let len = w.length;
	    this.TABLE[w] = {
	      p,
	      f,
	      s
	    };
	    if (!this.TABLE2[len]) this.TABLE2[len] = {};
	    this.TABLE2[len][w] = this.TABLE[w];
	  }
	  /**
	   * 從表格移除詞語
	   *
	   * 從字典表格中移除指定的詞語。
	   * 同時從主字典表格與二維字典表格中移除。
	   *
	   * @override
	   * @param {IWord | IDictRow | string} target - 要移除的詞語
	   * @returns {this} 返回實例以支援鏈式呼叫
	   */
	  remove(target) {
	    let {
	      data,
	      plus
	    } = this.__handleInput(target);
	    this._remove(data);
	    return this;
	  }
	  /**
	   * 內部移除方法
	   *
	   * 實際執行從表格移除詞語的邏輯。
	   *
	   * @override
	   * @protected
	   * @param {IWord} param0 - 詞條參數
	   * @param {string} param0.w - 詞語
	   * @param {number} [param0.p] - 詞性
	   * @param {number} [param0.f] - 詞頻
	   * @param {boolean} [param0.s] - 同步標記
	   * @returns {this} 返回實例以支援鏈式呼叫
	   */
	  _remove({
	    w,
	    p,
	    f,
	    s
	  }) {
	    let len = w.length;
	    delete this.TABLE[w];
	    if (this.TABLE2[len]) {
	      delete this.TABLE2[len][w];
	    }
	    return this;
	  }
	  /**
	   * 將表格序列化為字串
	   *
	   * 將目前的字典表格匯出為行格式的字串。
	   * 每行格式為：詞語 詞性 詞頻
	   *
	   * @override
	   * @param {string} [LF="\n"] - 換行符號
	   * @returns {string} 序列化後的字串
	   */
	  stringify(LF = "\n") {
	    let self = this;
	    return Object.entries(self.TABLE).reduce(function (a, [w, {
	      p,
	      f
	    }]) {
	      let line = segment.stringifyLine([w, p, f]);
	      a.push(line);
	      return a;
	    }, []).join(typeof LF === 'string' ? LF : "\n");
	  }
	}

	Object.defineProperty(exports, 'IDICT', {
		enumerable: true,
		get: function () { return tableCoreAbstract.IDICT; }
	});
	Object.defineProperty(exports, 'IDICT2', {
		enumerable: true,
		get: function () { return tableCoreAbstract.IDICT2; }
	});
	Object.defineProperty(exports, 'IOptions', {
		enumerable: true,
		get: function () { return tableCoreAbstract.IOptions; }
	});
	exports.TableDict = TableDict;
	exports.default = TableDict;
	exports.notNum = notNum;

	Object.defineProperty(exports, '__esModule', { value: true });

}));
//# sourceMappingURL=index.umd.development.cjs.map
