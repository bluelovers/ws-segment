/**
 * 行式載入器 (Line Loader) 模組
 *
 * 用於載入簡單的文字檔案，每行作為獨立的項目。
 * 適用於載入每行一個詞條的簡單字典檔案。
 */

import { LoaderClass } from '@novel-segment/dict-loader-core';

/**
 * 字典行類型
 *
 * 每行為一個簡單字串。
 */
export type IDictRow = string;

/**
 * 字典類型
 *
 * 字串行陣列。
 */
export type IDict = IDictRow[];

/**
 * 行式載入器實例
 *
 * 已配置為逐行載入的載入器實例。
 */
const libLoader = new LoaderClass<IDict, IDictRow>({
	/**
	 * 解析一行
	 *
	 * 直接返回該行內容，不進行任何轉換。
	 */
	parseLine(input: string): IDictRow
	{
		return input;
	}
});

/**
 * 非同步載入字典
 */
export const load = libLoader.load as typeof libLoader.load;

/**
 * 同步載入字典
 */
export const loadSync = libLoader.loadSync as typeof libLoader.loadSync;

/**
 * 以串流方式載入字典
 */
export const loadStream = libLoader.loadStream as typeof libLoader.loadStream;

/**
 * 以同步串流方式載入字典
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
 * 序列化資料陣列
 */
export const serialize = libLoader.serialize as typeof libLoader.serialize;

/**
 * 載入器實例
 */
export const Loader = libLoader;

export default libLoader.load;
