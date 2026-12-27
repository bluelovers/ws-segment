import { IDictRow, stringifyLine } from '@novel-segment/loader-line';
import { AbstractTableDictCore, IDICT, IDICT2, IOptions } from '@novel-segment/table-core-abstract';

/**
 * 行式字典表格抽象類別
 *
 * 原版 node-segment 的格式，以行為單位儲存詞語。
 * 每個詞語對應一個布林值，表示該詞語是否存在於表格中。
 * 適用於停用詞、黑名單等只需判斷是否存在的場景。
 */
export abstract class TableDictLine extends AbstractTableDictCore<boolean>
{
	/**
	 * 檢查詞語是否存在於表格中
	 *
	 * 覆寫父類別方法，返回布林值而非資料物件。
	 * 若詞語存在且值為布林類型，則返回該布林值；否則返回 null。
	 *
	 * Overrides parent method to return a boolean value instead of a data object.
	 * Returns the boolean value if the word exists and the value is of boolean type; otherwise returns null.
	 *
	 * @param {any} data - 輸入資料 / Input data
	 * @param {...any} argv - 其他參數 / Additional arguments
	 * @returns {boolean | null} 存在時返回布林值，否則返回 null / Boolean value if exists, null otherwise
	 */
	public override exists(data, ...argv)
	{
		let w = this._exists(data);

		let bool = this.TABLE[w];

		return typeof bool === 'boolean' ? bool : null
	}

	/**
	 * 新增詞語到表格
	 *
	 * 支援單一字串或字串陣列作為輸入。
	 * 將詞語加入表格並設為 true。
	 *
	 * @param {string | string[]} word - 要新增的詞語或詞語陣列
	 * @returns {this} 返回實例以支援鏈式呼叫
	 */
	add(word: string | string[])
	{
		let self = this;

		if (Array.isArray(word))
		{
			/** 批次新增多個詞語 */
			word.forEach(v => self._add(v))
		}
		else
		{
			self._add(word);
		}

		return this;
	}

	/**
	 * 內部新增方法
	 *
	 * 實際執行將詞語加入表格的邏輯。
	 * 會自動去除詞語前後空白，並忽略空字串。
	 *
	 * @protected
	 * @param {string} word - 要新增的詞語
	 */
	_add(word: string)
	{
		/** 去除前後空白 */
		word = word.trim();

		if (word)
		{
			this.TABLE[word] = true;
		}
	}

	/**
	 * 從表格移除詞語
	 *
	 * 從字典表格中移除指定的詞語。
	 *
	 * @override
	 * @param {string} word - 要移除的詞語
	 * @returns {this} 返回實例以支援鏈式呼叫
	 */
	override remove(word: string)
	{
		let self = this;
		self._remove(word);

		return this;
	}

	/**
	 * 內部移除方法
	 *
	 * 實際執行從表格移除詞語的邏輯。
	 *
	 * @override
	 * @protected
	 * @param {string} word - 要移除的詞語
	 */
	override _remove(word: string)
	{
		delete this.TABLE[word]
	}

	/**
	 * 將表格序列化為字串
	 *
	 * 將字典表格轉換為行格式的字串，每行一個詞語。
	 * 只輸出值為 true 的詞語。
	 *
	 * @override
	 * @param {string} [LF="\n"] - 換行符號
	 * @returns {string} 序列化後的字串
	 */
	override stringify(LF = "\n")
	{
		let self = this;

		return Object.entries(self.TABLE)
			.reduce(function (a, [w, bool])
			{
				/** 只輸出布林值為 true 的詞語 */
				if (bool)
				{
					let line = stringifyLine(w);
					a.push(line);
				}

				return a
			}, [])
			.join(typeof LF === 'string' ? LF : "\n")
			;
	}
}

export default TableDictLine
