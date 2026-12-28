/**
 * 字串化模組
 *
 * 提供將斷詞結果轉換為字串的功能。
 * 支援將詞詞物件 (IWord) 陣列或字串陣列轉換為純文字。
 *
 * @module @novel-segment/stringify
 */

import { IWord } from '@novel-segment/types';
import { ITSArrayListMaybeReadonly } from 'ts-type/lib/type/base';

/**
 * 字串化輸入類型
 *
 * 定義可被字串化的輸入資料類型。
 * 支援詞詞物件 (IWord) 或字串的陣列（可為唯讀）。
 */
export type IStringifyWordInput = ITSArrayListMaybeReadonly<IWord | string>;

/**
 * 將詞詞陣列轉換為字串陣列
 *
 * 將斷詞結果中的每個項目轉換為對應的字串。
 * 若項目為字串則直接返回；若為詞詞物件則取其 w 屬性（詞彙內容）。
 *
 * @param {IStringifyWordInput} words - 斷詞結果陣列
 * @param {...any[]} argv - 額外參數（保留供擴充使用）
 * @returns {string[]} 字串陣列
 * @throws {TypeError} 當項目不是有效的斷詞結果時拋出
 */
export function stringifyList(words: IStringifyWordInput, ...argv: any[]): string[]
{
	return words.map(function (item)
	{
		/** 若為字串直接返回 */
		if (typeof item === 'string')
		{
			return item;
		}
		/** 若為詞詞物件，取其詞彙內容 */
		else if ('w' in item)
		{
			return item.w;
		}
		else
		{
			/** 無效的斷詞結果格式 */
			throw new TypeError(`not a valid segment result list`)
		}
	});
}

/**
 * 將斷詞陣列連接成字串
 *
 * 将单词数组连接成字符串。
 * 將斷詞結果轉換為連續的文字字串，用於顯示或比對。
 *
 * @param {IStringifyWordInput} words - 断词结果数组
 * @param {...any[]} argv - 額外參數（保留供擴充使用）
 * @returns {string} 連接後的字串
 */
export function stringify(words: IStringifyWordInput, ...argv: any[]): string
{
	return stringifyList(words, ...argv).join('');
}

export default stringify
