/**
 * 黑名單表格模組
 * Blacklist Table Module
 */

import { AbstractTableDictCore, IDICT, IDICT2, IOptions } from '@novel-segment/table-core-abstract';
import { TableDictLine } from '@novel-segment/table-line';
import { EnumDictDatabase } from '@novel-segment/types';
import { ITSTypeAndStringLiteral } from 'ts-type/lib/helper/string';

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
export class TableDictBlacklist extends TableDictLine
{
	/**
	 * 表格類型識別碼
	 *
	 * 固定為 EnumDictDatabase.BLACKLIST，用於識別此表格類型。
	 */
	static override readonly type: ITSTypeAndStringLiteral<EnumDictDatabase.BLACKLIST> = EnumDictDatabase.BLACKLIST;

	/**
	 * 建構函式
	 *
	 * 初始化黑名單表格實例。
	 *
	 * @param {string} [type] - 表格類型識別碼，預設為 TableDictBlacklist.type
	 * @param {IOptions} [options] - 表格選項
	 * @param {...any} argv - 其他參數
	 */
	constructor(type: string = TableDictBlacklist.type, options?: IOptions, ...argv)
	{
		super(type, options, ...argv)
	}
}

export default TableDictBlacklist
