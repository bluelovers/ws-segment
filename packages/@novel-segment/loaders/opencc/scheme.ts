/**
 * OpenCC 方案字典載入器模組 (OpenCC Scheme Dictionary Loader)
 *
 * 提供 OpenCC 方案格式字典檔案的載入功能。
 * 方案格式支援一對多的詞彙對應，並可包含額外的方案資訊。
 *
 * 格式範例：
 * - 詞彙	對應詞1 對應詞2	方案名稱
 * - 詞彙	對應詞1 對應詞2
 *
 * @module @novel-segment/loaders/opencc/scheme
 */

import Bluebird from 'bluebird';
import { LoaderClass } from '@novel-segment/dict-loader-core';

/**
 * 字典行類型
 *
 * 每行包含：原始詞彙、對應詞彙陣列、選擇性方案名稱。
 */
export type IDictRow = [string, string[], string] | [string, string[]];

/**
 * 字典類型
 *
 * 字典行的陣列
 */
export type IDict = IDictRow[];

/**
 * OpenCC 方案字典載入器實例
 *
 * 使用 LoaderClass 配置的 OpenCC 方案格式載入器。
 */
const libLoader = new LoaderClass<IDict, IDictRow>({
	/**
	 * 解析一行字典
	 *
	 * 將 Tab 分隔的行解析為結構化資料。
	 * 第二欄位以空白分隔為陣列。
	 *
	 * @param {string} input - 原始行資料
	 * @returns {IDictRow} 解析後的行資料
	 */
	parseLine(input: string): IDictRow
	{
		let data = input
			.replace(/^\s+|\s+$/, '')
			.split(/\t/) as any as IDictRow
		;

		if (data.length > 1)
		{
			/**
			 * 將第二欄位以空白分隔為陣列
			 */
			// @ts-ignore
			data[1] = (data[1] || '').trim().split(/\s+/);
		}

		if (data.length > 2)
		{
			/** 保留第三欄位作為方案名稱 */
			data[2] = (data[2] || '').toString().trim();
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
		return input.trim().replace(/^\s+|\s+$/, '');
	},
});

/**
 * 非同步載入 OpenCC 方案字典
 */
export const load = libLoader.load as typeof libLoader.load;

/**
 * 同步載入 OpenCC 方案字典
 */
export const loadSync = libLoader.loadSync as typeof libLoader.loadSync;

/**
 * 非同步載入 OpenCC 方案字典串流
 */
export const loadStream = libLoader.loadStream as typeof libLoader.loadStream;

/**
 * 同步載入 OpenCC 方案字典串流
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
