import { AbstractTableDictCore, IDICT, IDICT2, IOptions } from '@novel-segment/table-core-abstract';
import { TableDictLine } from '@novel-segment/table-line';
import { ITSTypeAndStringLiteral } from 'ts-type/lib/helper/string';
import { EnumDictDatabase } from '@novel-segment/types';

/**
 * 分隔詞表格類別 Stopword (Separator)
 *
 * 原版 node-segment 的格式，用於儲存分隔詞列表。
 * 分隔詞是用於切割字串、進行簡易斷詞的字元或詞語，
 * 包括標點符號、特殊符號、語義分隔詞等。
 *
 * @example
 * ```typescript
 * const stopwordTable = new TableDictStopword();
 * stopwordTable.add(['，', '。', '的', '是']);
 * if (stopwordTable.exists('的')) {
 *   // 跳過分隔詞
 * }
 * ```
 */
export class TableDictStopword extends TableDictLine
{
	/**
	 * 表格類型識別碼
	 *
	 * 固定為 EnumDictDatabase.STOPWORD，用於識別此表格類型。
	 */
	static override readonly type: ITSTypeAndStringLiteral<EnumDictDatabase.STOPWORD> = EnumDictDatabase.STOPWORD;

	/**
	 * 建構函式
	 *
	 * 初始化分隔詞表格實例。
	 *
	 * @param {string} [type] - 表格類型識別碼，預設為 TableDictStopword.type
	 * @param {IOptions} [options] - 表格選項
	 * @param {...any} argv - 其他參數
	 */
	constructor(type: string = TableDictStopword.type, options?: IOptions, ...argv)
	{
		super(type, options, ...argv)
	}
}

export default TableDictStopword
