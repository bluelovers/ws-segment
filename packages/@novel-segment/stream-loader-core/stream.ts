/**
 * 非同步串流載入器模組 (Asynchronous Stream Loader)
 *
 * 提供字典檔案的非同步串流載入功能。
 * 此模組是字典載入器的核心元件，用於高效處理大型字典檔案。
 */

import { createStreamLine, IOptions, IStreamLine, IStreamLineWithValue } from './line';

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
 * 載入串流選項介面
 *
 * 建立載入串流的共用選項契約，非同步與同步載入串流皆依此設定逐行處理與完成回呼。
 *
 * @template T - 資料類型
 */
export type ILoadStreamOptions<T> = {

	/**
	 * 每行轉換函式
	 *
	 * 將原始行字串轉換為目標格式；未提供時原樣保留每行資料。
	 *
	 * @param {string} line - 原始行內容
	 */
	mapper?(line: string),

	/**
	 * 資料事件處理器
	 *
	 * 處理已轉換的行資料；未提供時將資料推入值陣列 (value)。
	 *
	 * @param {*} data - 已轉換的行資料
	 */
	ondata?(data),

	/**
	 * 完成回呼函式
	 *
	 * 串流關閉時以已載入的資料呼叫。
	 */
	callback?: ICallback<T>,

	/**
	 * 就緒事件處理器
	 *
	 * 串流準備好開始處理資料時觸發；未提供時初始化值陣列 (value)。
	 *
	 * @param {...any[]} argv - 事件參數
	 */
	onready?(...argv),

};

/**
 * 以指定的逐行串流工廠建立載入串流
 *
 * 套用未提供時的預設處理器，並掛上完成回呼的關閉處理器；
 * 非同步與同步載入串流共用此建立流程，差異僅在逐行串流的來源。
 *
 * @template T - 資料類型
 * @param {string} file - 檔案路徑
 * @param {ILoadStreamOptions<T>} options - 載入串流選項
 * @param {Function} fnCreateStreamLine - 逐行串流工廠函式
 * @returns {IStreamLineWithValue<T>} 帶值的串流
 */
export function createLoadStreamBy<T>(file: string,
	options: ILoadStreamOptions<T>,
	fnCreateStreamLine: (file: string, fn?: (data: string) => any, options?: IOptions) => IStreamLine
): IStreamLineWithValue<T>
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

	let stream: IStreamLineWithValue<any> = fnCreateStreamLine(file, options.mapper, {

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

/**
 * 建立載入串流
 *
 * 建立一個可讀串流，載入檔案並收集解析後的資料。
 * 此函式是字典載入器的主要進入點，用於非同步載入字典檔案。
 *
 * @template T - 資料類型
 * @param {string} file - 檔案路徑
 * @param {ILoadStreamOptions<T>} options - 載入串流選項
 * @returns {IStreamLineWithValue<T>} 帶值的串流
 */
export function createLoadStream<T>(file: string, options: ILoadStreamOptions<T> = {}): IStreamLineWithValue<T>
{
	return createLoadStreamBy(file, options, createStreamLine);
}

export default createLoadStream;