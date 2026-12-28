/**
 * 同義詞字典載入器模組 (Synonym Dictionary Loader)
 *
 * 提供同義詞字典檔案的載入功能。
 * 字典格式為以逗號分隔的同義詞列表。
 *
 * 格式範例：
 * - 詞彙1,詞彙2,詞彙3
 *
 * @module @novel-segment/loaders/segment/synonym
 */

import { wrapStreamToPromise, IStreamLineWithValue } from '@novel-segment/stream-loader-core/line';
import Promise = require('bluebird');
import createLoadStream, { ICallback } from '@novel-segment/stream-loader-core/stream';
import createLoadStreamSync from '@novel-segment/stream-loader-core/sync';
import { LoaderClass } from '@novel-segment/dict-loader-core';
import { ArrayTwoOrMore } from '@novel-segment/types';

/**
 * 字典行類型
 *
 * 每行為包含兩個或更多同義詞的陣列。
 */
export type IDictRow = ArrayTwoOrMore<string>;

/**
 * 字典類型
 *
 * 字典行的陣列
 */
export type IDict = IDictRow[];

/**
 * 同義詞字典載入器實例
 *
 * 使用 LoaderClass 配置的同義詞字典格式載入器。
 */
const libLoader = new LoaderClass<IDict, IDictRow>({
	/**
	 * 解析一行字典
	 *
	 * 將逗號分隔的行解析為同義詞陣列。
	 * 每行必須包含至少兩個詞彙。
	 *
	 * @param {string} input - 原始行資料
	 * @returns {IDictRow} 解析後的行資料
	 * @throws {ReferenceError} 當行格式無效時
	 */
	parseLine(input: string): IDictRow
	{
		let ret = input
			.replace(/^\s+|\s+$/, '')
			.split(',')
		;

		if (ret.length < 2)
		{
			throw new ReferenceError(`${input}`);
		}

		return ret.map(function (s: string)
		{
			s = s
				.replace(/^\s+|\s+$/, '')
				.trim()
			;

			if (s == '')
			{
				throw new ReferenceError(`${input}`);
			}

			return s;
		}) as any;
	},

	/**
	 * 過濾行
	 *
	 * 移除 BOM、修剪空白，並跳過註解行。
	 *
	 * @param {string} line - 原始行資料
	 * @returns {string | undefined} 過濾後的行，或 undefined 表示跳過
	 */
	filter(line: string)
	{
		line = line
			.replace(/\uFEFF/g, '')
			.trim()
			.replace(/^\s+|\s+$/, '')
		;

		/** 跳過空行與註解行（以 // 開頭） */
		if (line && line.indexOf('\/\/') != 0)
		{
			return line;
		}
	},

});

/**
 * 非同步載入同義詞字典
 */
export const load = libLoader.load as typeof libLoader.load;

/**
 * 同步載入同義詞字典
 */
export const loadSync = libLoader.loadSync as typeof libLoader.loadSync;

/**
 * 非同步載入同義詞字典串流
 */
export const loadStream = libLoader.loadStream as typeof libLoader.loadStream;

/**
 * 同步載入同義詞字典串流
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
