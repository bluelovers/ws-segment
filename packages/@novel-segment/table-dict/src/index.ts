/**
 * 字典表格模組 (Dictionary Table)
 */
import { IDictRow, stringifyLine } from '@novel-segment/loaders/segment';
import { textList as text_list } from '@lazy-cjk/zh-table-list/list';
import { AbstractTableDictCore, IDICT, IDICT2, IOptions } from '@novel-segment/table-core-abstract';
import { IWord } from '@novel-segment/types';

/**
 * 字典詞條資料結構
 *
 * 儲存每個詞語的詞性、頻率與同步狀態。
 */
export type ITableDictRow = {
	/**
	 * 詞性 (Part of Speech)
	 *
	 * 使用位元遮罩表示詞性標記。
	 */
	p: number,
	/**
	 * 詞頻 (Frequency)
	 *
	 * 詞語在語料庫中的出現頻率。
	 */
	f: number,
	/**
	 * 同步標記 (Sync Flag)
	 *
	 * 標記詞條是否已同步處理。
	 */
	s?: boolean,
};

export { IDICT, IDICT2, IOptions }

/**
 * 檢查值是否非數字
 *
 * 型別守衛函式，判斷值是否為非數字類型或 NaN。
 *
 * @template T - 輸入值的類型
 * @param {T} val - 要檢查的值
 * @returns {boolean} 若非數字或 NaN 則返回 true
 */
export function notNum<T>(val: T): val is Exclude<T, number>
{
	return typeof val !== 'number' || Number.isNaN(val)
}

/**
 * 字典表格類別
 *
 * 主要的字典表格實作，用於儲存詞語及其詞性、詞頻等資訊。
 * 支援自動簡繁轉換功能，可自動為詞語建立簡體、繁體、日文漢字等變體。
 *
 * @todo 掛接其他 dict
 */
export class TableDict extends AbstractTableDictCore<ITableDictRow>
{
	//public override type: string;

	/**
	 * 主字典表格
	 *
	 * 以詞語為鍵，儲存 ITableDictRow 資料。
	 */
	override TABLE: IDICT<ITableDictRow>;

	/**
	 * 二維字典表格
	 *
	 * 以詞語長度為第一層鍵，詞語為第二層鍵。
	 */
	override TABLE2: IDICT2<ITableDictRow>;

	//override options: IOptions;

	/**
	 * 檢查詞語是否存在於表格中
	 *
	 * 覆寫父類別方法，返回 ITableDictRow 類型。
	 *
	 * @override
	 * @param {IWord | IDictRow | string} data - 輸入資料
	 * @returns {ITableDictRow} 詞條資料
	 */
	override exists(data: IWord | IDictRow | string): ITableDictRow
	{
		return super.exists(data)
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
	protected __handleInput(data: IWord | IDictRow | string, skipExists?: boolean)
	{
		let w: string, p: number, f: number;
		let plus: Array<string | number>;

		if (typeof data === 'string')
		{
			w = data;
		}
		else if (Array.isArray(data))
		{
			[w, p, f, ...plus] = data;
		}
		else
		{
			({ w, p, f } = data);
		}

		/** 驗證詞語是否為有效字串 */
		if (typeof w !== 'string' || w === '')
		{
			throw new TypeError(JSON.stringify(data));
		}

		/**
		 * 若未跳過查詢且詞性或詞頻為 null，則嘗試從現有詞條繼承值
		 *
		 * 此邏輯用於更新現有詞條時保留原有的詞性或詞頻值。
		 *
		 * 條件說明：
		 * - !skipExists: 允許查詢現有詞條（skipExists 為 false 或 undefined）
		 * - p === null: 詞性未提供（明確傳入 null）
		 * - f === null: 詞頻未提供（明確傳入 null）
		 */
		if (!skipExists && (p === null || f === null))
		{
			let _orig = this.exists(w);
			if (_orig)
			{
				/** 從現有詞條繼承詞性 */
				if (p === null) p = _orig.p;
				/** 從現有詞條繼承詞頻 */
				if (f === null) f = _orig.f;
			}
		}

		/** 若未提供詞性或詞頻，則預設為 0 */
		p = notNum(p) ? 0 : p;
		f = notNum(f) ? 0 : f;

		return {
			data: {
				w, p, f,
			},
			plus,
		}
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
	add(data: IWord | IDictRow | string, skipExists?: boolean)
	{
		let w: string, p: number, f: number;
		let plus: Array<string | number>;

		{
			let ret = this.__handleInput(data, skipExists);

			({ w, p, f } = ret.data);
			plus = ret.plus;
		}

		/** 若詞語已存在且設定跳過，則直接返回 */
		if (skipExists && this.exists(w))
		{
			return this;
		}

		/** 預留擴充欄位處理 */
		if (plus?.length)
		{
			/** @todo do something */
		}

		this._add({ w, p, f, s: true });

		let self = this;

		/**
		 * 自動建立中日韓字元變體
		 *
		 * @todo 需要更聰明的作法 目前的做法實在太蠢
		 *
		 * @BUG 在不明原因下 似乎不會正確的添加每個項目 如果遇到這種情形請手動添加簡繁項目
		 */
		if (1 && this.options.autoCjk)
		{
			/** 取得詞語的所有變體形式 */
			let wa = text_list(w);

			wa.forEach(function (w2)
			{
				/** 若變體與原詞不同且不存在於表格中，則加入 */
				if (w2 !== w && !self.exists(w2))
				{
					self._add({ w: w2, p, f });
				}
			});

			/*
			let w2: string;
			w2 = CjkConv.zh2jp(w);

			if (w2 != w && !this.exists(w2))
			{
				this._add({w: w2, p, f});
				//console.log(w2);
			}

			w2 = CjkConv.cjk2zht(w);

			if (w2 !== w && !this.exists(w2))
			{
				this._add({w: w2, p, f});
				//console.log(w2);
			}

			w2 = CjkConv.cjk2zhs(w);

			if (w2 !== w && !this.exists(w2))
			{
				this._add({w: w2, p, f});
				//console.log(w2);
			}
			*/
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
	protected _add({ w, p, f, s }: {
		w: string,
		p: number,
		f: number,
		s?: boolean,
	})
	{
		let len = w.length;

		/** 加入主字典表格 */
		this.TABLE[w] = {
			p,
			f,
			s,
		} as ITableDictRow;

		/** 加入二維字典表格（按長度分組） */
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
	override remove(target: IWord | IDictRow | string)
	{
		let { data, plus } = this.__handleInput(target);

		this._remove(data);

		return this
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
	protected override _remove({ w, p, f, s }: IWord)
	{
		let len = w.length;

		/** 從主字典表格移除 */
		delete this.TABLE[w];
		/** 從二維字典表格移除 */
		if (this.TABLE2[len])
		{
			delete this.TABLE2[len][w]
		}

		return this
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
	override stringify(LF = "\n")
	{
		let self = this;

		return Object.entries(self.TABLE)
			.reduce(function (a, [w, { p, f }])
			{
				let line = stringifyLine([w, p, f]);

				a.push(line);

				return a
			}, [])
			.join(typeof LF === 'string' ? LF : "\n")
			;
	}
}

export default TableDict
