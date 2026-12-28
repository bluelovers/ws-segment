(function (global, factory) {
	typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('lodash-es')) :
	typeof define === 'function' && define.amd ? define(['exports', 'lodash-es'], factory) :
	(global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.NovelSegmentTableCoreAbstract = {}, global.lodashEs));
})(this, (function (exports, lodashEs) { 'use strict';

	/**
	 * 字典表格核心抽象類別
	 *
	 * 所有字典表格的基礎抽象類別，提供共用的儲存結構與操作方法。
	 * 子類別需實作 add() 與 _add() 方法，可選實作 remove() 與 stringify()。
	 *
	 * @template T - 表格儲存的值類型
	 */
	class AbstractTableDictCore {
	  TABLE = Object.create(null);
	  TABLE2 = Object.create(null);
	  /**
	   * 建構函式
	   *
	   * 初始化字典表格實例，可傳入現有表格資料以複用。
	   *
	   * @param {string} type - 表格類型識別碼
	   * @param {IOptions} options - 表格選項
	   * @param {ITableDictExistsTable<T>} existsTable - 現有表格資料
	   * @param {...any} argv - 其他參數
	   */
	  constructor(type, options = {}, existsTable, ...argv) {
	    this.type = type;
	    this.options = Object.assign({}, this.options, options);
	    if (existsTable) {
	      if (existsTable.TABLE) {
	        this.TABLE = existsTable.TABLE;
	      }
	      if (existsTable.TABLE2) {
	        this.TABLE2 = existsTable.TABLE2;
	      }
	    }
	    this._init();
	  }
	  _init() {
	    Object.setPrototypeOf(this.TABLE, null);
	    Object.setPrototypeOf(this.TABLE2, null);
	  }
	  /**
	   * 內部存在檢查輔助方法
	   *
	   * 從各種輸入格式中提取詞語字串。
	   * 支援字串、陣列或 IWord 物件格式。
	   *
	   * @protected
	   * @template U - 輸入資料類型
	   * @param {U} data - 輸入資料
	   * @param {...any} argv - 其他參數
	   * @returns {string} 提取的詞語
	   */
	  _exists(data, ...argv) {
	    let w;
	    if (typeof data === 'string') {
	      w = data;
	    } else if (Array.isArray(data)) {
	      [w] = data;
	    } else {
	      ({
	        w
	      } = data);
	    }
	    return w;
	  }
	  /**
	   * 檢查詞語是否存在於表格中
	   *
	   * 查詢主字典表格中是否存在指定的詞語。
	   * 若存在則返回對應的值，否則返回 null。
	   *
	   * @template U - 輸入資料類型
	   * @param {U} data - 輸入資料（字串、陣列或 IWord）
	   * @param {...any} argv - 其他參數
	   * @returns {T | null} 存在時返回對應值，否則返回 null
	   */
	  exists(data, ...argv) {
	    const w = this._exists(data);
	    return this.TABLE[w] || null;
	  }
	  /**
	   * 新增詞語到表格
	   *
	   * 抽象方法，子類別必須實作。
	   * 將詞語及其相關資料加入字典表格。
	   *
	   * @abstract
	   * @param {any} data - 要新增的資料
	   * @param {...any} argv - 其他參數
	   * @returns {this} 返回實例以支援鏈式呼叫
	   */

	  /**
	   * 內部新增方法
	   *
	   * 抽象方法，子類別必須實作。
	   * 實際執行將資料加入表格的邏輯。
	   *
	   * @abstract
	   * @protected
	   * @param {any} data - 要新增的資料
	   * @param {...any} argv - 其他參數
	   */

	  /**
	   * 從表格移除詞語
	   *
	   * 可選方法，子類別可依需求實作。
	   * 從字典表格中移除指定的詞語。
	   *
	   * @param {any} data - 要移除的資料
	   * @param {...any} argv - 其他參數
	   * @returns {this} 返回實例以支援鏈式呼叫
	   */

	  /**
	   * 內部移除方法
	   *
	   * 可選方法，子類別可依需求實作。
	   * 實際執行從表格移除資料的邏輯。
	   *
	   * @protected
	   * @param {any} data - 要移除的資料
	   * @param {...any} argv - 其他參數
	   */

	  /**
	   * 匯出表格為 JSON 物件
	   *
	   * 返回主字典表格的深拷貝，避免外部修改影響內部資料。
	   *
	   * @param {...any} argv - 其他參數
	   * @returns {IDICT<T>} 表格的深拷貝
	   */
	  json(...argv) {
	    return lodashEs.cloneDeep(this.TABLE);
	  }
	  /**
	   * 將表格序列化為字串
	   *
	   * 可選方法，子類別可依需求實作。
	   * 將字典表格轉換為可儲存或傳輸的字串格式。
	   *
	   * @param {...any} argv - 其他參數
	   * @returns {string} 序列化後的字串
	   */

	  /**
	   * 取得表格中的詞語數量
	   *
	   * 返回主字典表格中儲存的詞語總數。
	   *
	   * @returns {number} 詞語數量
	   */
	  size() {
	    return Object.keys(this.TABLE).length;
	  }
	}

	exports.AbstractTableDictCore = AbstractTableDictCore;
	exports.default = AbstractTableDictCore;

	Object.defineProperty(exports, '__esModule', { value: true });

}));
//# sourceMappingURL=index.umd.development.cjs.map
