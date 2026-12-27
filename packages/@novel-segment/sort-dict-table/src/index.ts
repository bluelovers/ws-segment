import {
	chkLineType,
	EnumLineType,
	handleDictLines,
	ILoadDictFileRow2,
	USE_CJK_MODE,
} from '@novel-segment/util-compare';
import { load } from '@novel-segment/loader-line';
import { getCjkName, zhDictCompare } from '@novel-segment/util';
import { parseLine as parseFn } from '@novel-segment/loaders/segment';

/**
 * 字典表格行資料類型
 *
 * 繼承自 ILoadDictFileRow2，用於處理字典表格資料。
 */
export type IHandleDictTable = ILoadDictFileRow2

/**
 * 排序選項介面
 *
 * 提供排序過程中可選的回呼函式配置。
 */
export interface IOptions
{
	/**
	 * 忽略行的回呼函式
	 *
	 * 當某行被判定為應忽略（如註解行）時呼叫。
	 *
	 * @param {IHandleDictTable} cur - 當前被忽略的行資料
	 * @returns {any} 任意返回值
	 */
	cbIgnore?(cur: IHandleDictTable): any
}

/**
 * 排序字典行
 *
 * 將原始字典行陣列解析、過濾並排序為結構化的字典表格資料。
 *
 * @param {string[]} lines - 原始字典行字串陣列
 * @param {string} [file] - 來源檔案路徑（選填）
 * @param {IOptions} [options] - 排序選項
 * @returns {IHandleDictTable[]} 排序後的字典表格資料陣列
 */
export function sortLines(lines: string[], file?: string, options?: IOptions): IHandleDictTable[]
{
	/** 取得忽略行的回呼函式，若未提供則使用空函式 */
	const cbIgnore = options?.cbIgnore ?? (() => {});

	const list = handleDictLines<IHandleDictTable>(lines, function (list, cur)
	{
		/** 記錄來源檔案路徑 */
		cur.file = file;

		/** 解構解析後的資料：詞語、詞性、頻率 */
		let [w, p, f] = cur.data;

		/** 取得 CJK 字元的標準化識別 ID */
		let cjk_id = getCjkName(w, USE_CJK_MODE);

		cur.cjk_id = cjk_id;
		/** 檢查並設定行類型 */
		cur.line_type = chkLineType(cur.line);

		/** 如果是註解行，呼叫忽略回呼並排除該行 */
		if (cur.line_type === EnumLineType.COMMENT)
		{
			cbIgnore(cur);

			return false;
		}

		/** 如果頻率超過 15000，保留原始行格式（目前未實作轉換） */
		if (f > 15000)
		{
			//cur.line = [w, toHex(p), 0].join('|');
		}

		return true;
	}, {
		// @ts-ignore
		parseFn,
	});

	/** 對處理後的列表進行排序 */
	return SortList(list)
}

/**
 * 載入並排序字典檔案
 *
 * 非同步載入字典檔案，並將其內容排序為結構化的字典表格資料。
 *
 * @param {string} file - 字典檔案路徑
 * @param {IOptions} [options] - 排序選項
 * @returns {Promise<IHandleDictTable[]>} 排序後的字典表格資料陣列 Promise
 */
export function loadFile(file: string, options?: IOptions)
{
	return load(file).then(lines => sortLines(lines, file, options))
}

/**
 * 排序字典表格列表
 *
 * 根據 CJK 字元順序及原始索引位置對字典表格資料進行排序。
 * 排序規則：
 * 1. 標籤註解行（COMMENT_TAG）依原始索引順序排列
 * 2. 一般註解行（COMMENT）依原始索引順序排列
 * 3. 基礎行（BASE）依 CJK 字元順序排序，相同時依原始索引排序
 *
 * @template T - 行資料類型，繼承自 ILoadDictFileRow2
 * @param {T[]} ls - 待排序的列表
 * @returns {T[]} 排序後的列表
 */
export function SortList<T extends ILoadDictFileRow2<any> = ILoadDictFileRow2>(ls: T[])
{
	return ls.sort(function (a: ILoadDictFileRow2, b: ILoadDictFileRow2)
	{
		/** 如果任一行為標籤註解行，依原始索引排序 */
		if (
			a.line_type === EnumLineType.COMMENT_TAG
			|| b.line_type === EnumLineType.COMMENT_TAG
		)
		{
			return (a.index - b.index);
		}
		/** 如果任一行為一般註解行，依原始索引排序 */
		else if (
			a.line_type === EnumLineType.COMMENT
			|| b.line_type === EnumLineType.COMMENT
		)
		{
			return (a.index - b.index);
		}

		/** 基礎行依 CJK 字元順序排序，相同時依原始索引排序 */
		let ret = zhDictCompare(a.cjk_id, b.cjk_id)
			|| (a.index - b.index)
			|| 0
		;

		return ret;
	})
}

export default sortLines
