/**
 * 列舉工具模組 (Enum Utility Module)
 *
 * 提供列舉類型的輔助函數，
 * 用於判斷和篩選列舉值。
 *
 * @module @novel-segment/postag
 */

import { IEnumLike } from '../types';

/**
 * 檢查列舉值是否為 NaN
 *
 * 判斷傳入的值是否無法轉換為有效數字，
 * 用於區分列舉的鍵名與數值。
 *
 * @param {any} v - 待檢查的值 / Value to check
 * @returns {boolean} 是否為 NaN / Whether it is NaN
 */
export function enumIsNaN(v)
{
	return isNaN(Number(v));
}

/**
 * 取得列舉鍵值列表
 *
 * 根據篩選條件取得列舉的鍵值列表。
 * 可選擇取得數值鍵或名稱鍵。
 *
 * @template T - 列舉類型 / Enum type
 * @param {T} varEnum - 列舉物件 / Enum object
 * @param {boolean} [byValue] - 是否依數值篩選 / Whether to filter by value
 *   - true: 返回名稱鍵（值為 NaN 的鍵）
 *   - false/undefined: 返回數值鍵（值為數字的鍵）
 * @returns {string[]} 篩選後的鍵值陣列 / Filtered key array
 */
export function enumList<T extends IEnumLike<any>>(varEnum: T, byValue?: boolean)
{
	/** 取得所有鍵值 */
	let keys = Object.keys(varEnum);

	if (byValue)
	{
		/** 返回名稱鍵（值無法轉為數字者） */
		return keys.filter(key => isNaN(Number(varEnum[key])));
	}
	else
	{
		/** 返回數值鍵（值可轉為數字者） */
		return keys.filter(key => !isNaN(Number(varEnum[key])));
	}
}
