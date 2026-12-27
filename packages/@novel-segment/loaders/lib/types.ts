/**
 * 載入器模組類型定義
 *
 * 定義載入器模組所需的類型與工具函式。
 */

import LoaderClass from '@novel-segment/dict-loader-core';

/**
 * 載入器模組介面
 *
 * 定義載入器模組的類型，繼承自 LoaderClass。
 *
 * @template T - 字典資料類型
 */
export type IRequireModule<T = any> = LoaderClass<T, any>

/**
 * 檢查值是否已定義（非 null 且非 undefined）
 *
 * @template T - 值的類型
 * @param {T} value - 要檢查的值
 * @returns {boolean} 若值已定義則返回 true
 */
export function isDefined<T>(value: T): value is NonNullable<T>
{
	return value !== undefined && value !== null
}

/**
 * 檢查值是否未定義（為 null 或 undefined）
 *
 * @template T - 值的類型
 * @param {T} value - 要檢查的值
 * @returns {boolean} 若值未定義則返回 true
 */
export function isUndefined<T>(value: T): value is NonNullable<T>
{
	return value === null || value === void 0
}
