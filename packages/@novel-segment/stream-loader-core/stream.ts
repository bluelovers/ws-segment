/**
 * 非同步串流載入器模組 (Asynchronous Stream Loader)
 *
 * 提供字典檔案的非同步串流載入功能。
 * 此模組是字典載入器的核心元件，用於高效處理大型字典檔案。
 */

import { createStreamLine, IStreamLineWithValue } from './line';

/**
 * 回呼函式介面
 *
 * 定義串流載入完成時的回呼函式類型。
 * 當串流載入完成或發生錯誤時，會呼叫此回呼函式。
 */
export interface ICallback<T>
{
	/**
	 * 回呼函式
	 *
	 * 當串流載入完成或發生錯誤時被呼叫。
	 *
	 * @param {Error} err - 錯誤物件，若無錯誤則為 null
	 * @param {T} [data] - 已載入的資料
	 * @param {IStreamLineWithValue<T>} [stream] - 串流實例
	 */
	(err: Error, data?: T, stream?: IStreamLineWithValue<T>): void
}

/**
 * 建立載入串流
 *
 * 建立一個可讀串流，載入檔案並收集解析後的資料。
 * 此函式是字典載入器的主要進入點，用於非同步載入字典檔案。
 *
 * @template T - 資料類型
 * @param {string} file - 檔案路徑
 * @param {Object} options - 串流選項
 * @param {Function} [options.mapper] - 每行轉換函式
 * @param {Function} [options.ondata] - 資料事件處理器
 * @param {ICallback<T>} [options.callback] - 完成回呼函式
 * @param {Function} [options.onready] - 就緒事件處理器
 * @returns {IStreamLineWithValue<T>} 帶值的串流
 */
export function createLoadStream<T>(file: string, options: {

	mapper?(line: string),
	ondata?(data),

	callback?: ICallback<T>,

	onready?(...argv),

} = {}): IStreamLineWithValue<T>
{

	/** 預設的就緒處理器：初始化值陣列 */
	options.onready = options.onready || function (src, ...argv)
	{
		// @ts-ignore
		this['value'] = this['value'] || [];
	};

	/** 預設的轉換函式：原樣返回每行資料 */
	options.mapper = options.mapper || function (data)
	{
		return data;
	};

	/** 預設的資料處理器：將資料推入值陣列 */
	options.ondata = options.ondata || function (data)
	{
		// @ts-ignore
		this['value'] = this['value'] || [];
		// @ts-ignore
		(this['value'] as any[]).push(data);
	};

	let stream: IStreamLineWithValue<any> = createStreamLine(file, options.mapper, {

		onready: options.onready,

		ondata: options.ondata,

		/**
		 * 關閉處理器：以已載入的資料呼叫回呼函式
		 */
		onclose()
		{
			if (options.callback)
			{
				options.callback.call(this, null, stream.value, stream)
			}
		},
	});

	return stream;
}

export default createLoadStream;