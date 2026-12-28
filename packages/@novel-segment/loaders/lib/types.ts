/**
 * 提供載入器模組工廠所需的模組型別與子類型判斷。
 */

import LoaderClass from '@novel-segment/dict-loader-core';

/**
 * 載入器模組 (Loader Module) 的型別，以 LoaderClass 為基礎。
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
