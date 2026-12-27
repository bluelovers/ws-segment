/**
 * 字典表格核心抽象模組 (Dictionary Table Core Abstract)
 */

import type { IDictRow } from '@novel-segment/loaders/segment';
import type { IWord } from '@novel-segment/types';
import { cloneDeep } from 'lodash';

/**
 * 表格選項介面
 *
 * 定義字典表格的配置選項。
 */
export type IOptions = {
	/**
	 * 自動轉換中日韓字元
	 *
	 * 啟用後會自動處理簡繁轉換、日文漢字等變體。
	 */
	autoCjk?: boolean,
}

/**
 * 字典介面
 *
 * 以字串為鍵的字典結構，儲存任意類型的值。
 */
export interface IDICT<T = any>
{
	[key: string]: T,
}

/**
 * 二維字典介面
 *
 * 以數字為鍵的第一層字典，值為另一個字典結構。
 * 用於按長度分組儲存詞條，提升查詢效率。
 */
export interface IDICT2<T = any>
{
	[key: number]: IDICT<T>,
}

/**
 * 表格存在介面
 *
 * 定義可傳入建構函式的現有表格結構。
 */
export interface ITableDictExistsTable<T>
{
	/**
	 * 主字典表格
	 */
	TABLE?: IDICT<T>,
	/**
	 * 二維字典表格（按長度索引）
	 */
	TABLE2?: any | IDICT2<T>,
}

/**
 * 字典表格核心抽象類別
 *
 * 所有字典表格的基礎抽象類別，提供共用的儲存結構與操作方法。
 * 子類別需實作 add() 與 _add() 方法，可選實作 remove() 與 stringify()。
 *
 * @template T - 表格儲存的值類型
 */
export abstract class AbstractTableDictCore<T>
{
	/**
	 * 表格類型識別碼（靜態）
	 */
	public static type: string;

	/**
	 * 表格類型識別碼
	 */
	public type: string;

	/**
	 * 主字典表格
	 *
	 * 以詞語為鍵，儲存對應的值。
	 * 使用 Object.create(null) 建立無原型鏈的物件，避免屬性衝突。
	 */
	public TABLE: IDICT<T> = Object.create(null);

	/**
	 * 二維字典表格
	 *
	 * 以詞語長度為第一層鍵，詞語為第二層鍵。
	 * 用於優化按長度查詢的效能。
	 */
	public TABLE2: any | IDICT2<T> = Object.create(null);

	/**
	 * 表格選項
	 */
	public options: IOptions;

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
	constructor(type: string, options: IOptions = {}, existsTable?: ITableDictExistsTable<T>, ...argv)
	{
		this.type = type;

		this.options = Object.assign({}, this.options, options);

		/** 載入現有表格資料 */
		if (existsTable)
		{
			if (existsTable.TABLE)
			{
				this.TABLE = existsTable.TABLE;
			}

			if (existsTable.TABLE2)
			{
				this.TABLE2 = existsTable.TABLE2;
			}
		}

		this._init();
	}

	/**
	 * 內部初始化方法
	 *
	 * 設定 TABLE 與 TABLE2 的原型為 null，確保乾淨的字典結構。
	 */
	_init()
	{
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
	protected _exists<U extends IWord | IDictRow | string>(data: U, ...argv)
	{
		let w: string;

		if (typeof data === 'string')
		{
			w = data;
		}
		else if (Array.isArray(data))
		{
			[w] = data;
		}
		else
		{
			({ w } = data as IWord);
		}

		return w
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
	public exists<U extends IWord | IDictRow | string>(data: U, ...argv)
	{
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
	public abstract add(data, ...argv): this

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
	protected abstract _add(data, ...argv)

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
	public remove?(data, ...argv): this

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
	protected _remove?(data, ...argv)

	/**
	 * 匯出表格為 JSON 物件
	 *
	 * 返回主字典表格的深拷貝，避免外部修改影響內部資料。
	 *
	 * @param {...any} argv - 其他參數
	 * @returns {IDICT<T>} 表格的深拷貝
	 */
	public json(...argv): IDICT<T>
	{
		return cloneDeep(this.TABLE)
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
	public stringify?(...argv): string

	/**
	 * 取得表格中的詞語數量
	 *
	 * 返回主字典表格中儲存的詞語總數。
	 *
	 * @returns {number} 詞語數量
	 */
	public size(): number
	{
		return Object.keys(this.TABLE).length;
	}
}

export default AbstractTableDictCore;
