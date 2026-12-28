/**
 * 同義詞表格模組
 *
 * Created by user on 2018/4/19/019.
 */

import { IDICT, IOptions } from '@novel-segment/table-core-abstract';
import { TableDictSynonymPanGu } from '@novel-segment/table-synonym-pangu';
import { ArrayTwoOrMore } from '@novel-segment/types';

/**
 * 同義詞表格選項介面
 *
 * 擴充基礎選項，新增同義詞處理相關的配置。
 */
export interface IOptionsTableDictSynonym extends IOptions
{
	/**
	 * 若詞語已存在則跳過
	 */
	skipExists?: boolean
	/**
	 * 強制覆寫已存在的對應
	 */
	forceOverwrite?: boolean
}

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
export class TableDictSynonym extends TableDictSynonymPanGu
{
	/**
	 * 表格選項
	 */
	public override options: IOptionsTableDictSynonym;

	/**
	 * 緩存主鍵對應表
	 *
	 * 儲存正字對應到所有變體詞的陣列。
	 * 格式：{ 正字: [變體1, 變體2, ...] }
	 */
	public override TABLE2: IDICT<string[]>;

	/**
	 * 建構函式
	 *
	 * 初始化同義詞表格實例。
	 *
	 * @param {string} [type] - 表格類型識別碼，預設為 TableDictSynonym.type
	 * @param {IOptionsTableDictSynonym} [options] - 表格選項
	 * @param {...any} argv - 其他參數
	 */
	constructor(type: string = TableDictSynonym.type, options?: IOptionsTableDictSynonym, ...argv)
	{
		super(type, options, ...argv)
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
	override add(data: ArrayTwoOrMore<string>, skipExists?: boolean, forceOverwrite?: boolean)
	{
		/** 驗證輸入格式 */
		if (!Array.isArray(data) || data.length < 2)
		{
			throw new TypeError(JSON.stringify(data));
		}

		/** 取出正字（第一個元素） */
		const w = this._trim(data.shift());

		if (!w.length)
		{
			throw new TypeError(JSON.stringify(data));
		}

		const self = this;

		/** 初始化正字的變體詞陣列 */
		self.TABLE2[w] ??= [];

		/** 使用選項預設值 */
		forceOverwrite ??= this.options.forceOverwrite;
		skipExists ??= this.options.skipExists ?? true;

		/** 處理每個變體詞 */
		data.forEach(function (bw, index)
		{
			bw = self._trim(bw);

			/** 跳過空字串 */
			if (!bw.length)
			{
				if (index === 0)
				{
					throw new TypeError();
				}

				return;
			}

			/** 檢查是否跳過已存在的詞語 */
			if ((!forceOverwrite) && (skipExists && self.exists(bw) || bw in self.TABLE2))
			{
				return;
			}

			/** 加入變體詞到對應表 */
			self.TABLE2[w].push(bw);
			/** 建立變體詞到正字的對應 */
			self._add(bw, w);

			//skipExists = true;
		});

		return this;
	}

}

export default TableDictSynonym
