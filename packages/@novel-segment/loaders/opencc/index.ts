/**
 * OpenCC 字典載入器模組 (OpenCC Dictionary Loader)
 *
 * 提供 OpenCC（開放中文轉換）格式字典檔案的載入功能。
 * OpenCC 字典格式為以 Tab 分隔的詞彙對應表。
 *
 * 格式範例：
 * - 詞彙1	詞彙2	（以 Tab 分隔）
 *
 * @module @novel-segment/loaders/opencc
 */

import Bluebird from 'bluebird';
import { LoaderClass } from '@novel-segment/dict-loader-core';

/**
 * 字典行類型
 *
 * 每行為字串陣列，包含對應的詞彙。
 */
export type IDictRow = string[];

/**
 * 字典類型
 *
 * 字典行的陣列
 */
export type IDict = IDictRow[];

/**
 * OpenCC 字典載入器實例
 *
 * 使用 LoaderClass 配置的 OpenCC 格式載入器。
 */
const libLoader = new LoaderClass<IDict, IDictRow>({
	/**
	 * 解析一行字典
	 *
	 * 將 Tab 分隔的行解析為字串陣列。
	 *
	 * @param {string} input - 原始行資料
	 * @returns {IDictRow} 解析後的行資料
	 * @throws {Error} 當行格式無效（少於 2 個元素）時
	 */
	parseLine(input: string): IDictRow
	{
		let data = input.split(/\t/);

		if (data.length < 2)
		{
			throw new Error();
		}

		return data;
	},
	/**
	 * 過濾行
	 *
	 * 移除行首尾空白。
	 *
	 * @param {string} input - 原始行資料
	 * @returns {string} 過濾後的行
	 */
	filter(input: string)
	{
		return input.trim();
	},
});

/**
 * 非同步載入 OpenCC 字典
 */
export const load = libLoader.load as typeof libLoader.load;

/**
 * 同步載入 OpenCC 字典
 */
export const loadSync = libLoader.loadSync as typeof libLoader.loadSync;

/**
 * 非同步載入 OpenCC 字典串流
 */
export const loadStream = libLoader.loadStream as typeof libLoader.loadStream;

/**
 * 同步載入 OpenCC 字典串流
 */
export const loadStreamSync = libLoader.loadStreamSync as typeof libLoader.loadStreamSync;

/**
 * 解析單行
 */
export const parseLine = libLoader.parseLine as typeof libLoader.parseLine;

/**
 * 將資料行轉換回字串
 */
export const stringifyLine = libLoader.stringifyLine as typeof libLoader.stringifyLine;

/**
 * 序列化資料陣列
 */
export const serialize = libLoader.serialize as typeof libLoader.serialize;

/**
 * 載入器實例
 */
export const Loader = libLoader;

export default libLoader.load;
