/**
 * 分隔詞 (Stopword, Separator) 載入器模組
 *
 * 用於載入分隔詞字典檔案，
 * 每行內容會在加入字典前進行修剪。
 *
 * Created by user on 2018/4/14/014.
 *
 * @module @novel-segment/loader-stopword
 */

import { LoaderClass } from '@novel-segment/dict-loader-core';

/**
 * 字典行類型
 *
 * 每行為一個分隔詞字串。
 */
export type IDictRow = string;

/**
 * 字典類型
 *
 * 分隔詞字串陣列。
 */
export type IDict = IDictRow[];

/**
 * 分隔詞載入器實例
 *
 * 已配置分隔詞載入功能的載入器實例，包含修剪功能。
 */
const libLoader = new LoaderClass<IDict, IDictRow>({
	/**
	 * 解析一行
	 *
	 * 過濾後直接返回該行內容。
	 */
	parseLine(input: string): IDictRow
	{
		return input;
	},

	/**
	 * 過濾一行
	 *
	 * 修剪該行的空白字元。
	 */
	filter(input: string)
	{
		return input.trim();
	},
});

/**
 * 非同步載入分隔詞字典
 */
export const load = libLoader.load as typeof libLoader.load;

/**
 * 同步載入分隔詞字典
 */
export const loadSync = libLoader.loadSync as typeof libLoader.loadSync;

/**
 * 以串流方式載入分隔詞字典
 */
export const loadStream = libLoader.loadStream as typeof libLoader.loadStream;

/**
 * 以同步串流方式載入分隔詞字典
 */
export const loadStreamSync = libLoader.loadStreamSync as typeof libLoader.loadStreamSync;

/**
 * 解析單行
 */
export const parseLine = libLoader.parseLine as typeof libLoader.parseLine;

/**
 * 字串化資料行
 */
export const stringifyLine = libLoader.stringifyLine as typeof libLoader.stringifyLine;

/**
 * 載入器實例
 */
export const Loader = libLoader;

export default libLoader.load;