/**
 * 非同步串流載入器模組 (Asynchronous Stream Loader)
 *
 * 提供字典檔案的非同步串流載入功能。
 * 此模組是字典載入器的核心元件，用於高效處理大型字典檔案。
 */

import { createStreamLine, ILineInput, IOptions, IStreamLine, IStreamLineWithValue } from './line';
import { shouldTrimBounded, type IBoundedOptions } from './lru';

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
 * 分析執行期物件 (Runtime)
 *
 * 每次載入建立一份，於該次載入的各 hook 間共享；
 * 分析器可用它累積跨行狀態，例如以續行 (Continuation) 判斷目前行所屬的群組。
 */
export type IRuntime = Record<string, any>;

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
	 * 第二參數為串流實例，第三參數為本次載入的執行期物件。
	 *
	 * @param {string} line - 原始行內容
	 * @param {IStreamLineWithValue<T>} self - 所屬串流
	 * @param {IRuntime} runtime - 本次載入的執行期物件
	 */
	mapper?(line: string, self?: IStreamLineWithValue<T>, runtime?: IRuntime),

	/**
	 * 執行期物件
	 *
	 * 由呼叫端注入的共享狀態容器；未提供時於建立串流時自行建立，
	 * 並掛載於串流的 pipeRuntime 屬性供載入完成後取用。
	 */
	runtime?: IRuntime,

	/**
	 * value 保留策略 (Value Retention)
	 *
	 * 提供時 value 以有界陣列累積：項目數達 limit + buffer 時由最舊一端剪裁回 limit，
	 * 使長駐串流的 value 不會隨時間無界增長。
	 * value 僅單向追加、不依讀取更新順序，故淘汰依加入順序決定。
	 */
	valueRetention?: IBoundedOptions,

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
 * @template TSource - 來源類型，由逐行串流工廠解讀
 * @param {TSource} source - 行來源
 * @param {ILoadStreamOptions<T>} options - 載入串流選項
 * @param {Function} fnCreateStreamLine - 逐行串流工廠函式
 * @returns {IStreamLineWithValue<T>} 帶值的串流
 */
export function createLoadStreamBy<T, TSource = string>(source: TSource,
	options: ILoadStreamOptions<T>,
	fnCreateStreamLine: (source: TSource, fn?: (data: string) => any, options?: IOptions) => IStreamLine
): IStreamLineWithValue<T>
{

	/**
	 * 本次載入的執行期物件：優先採用呼叫端注入的實例，
	 * 讓載入器與串流層共享同一份跨行狀態
	 */
	const runtime = options.runtime = options.runtime || {};

	/** 預設的就緒處理器：初始化值陣列 */
	options.onready = options.onready || function (src, ...argv)
	{
		// @ts-ignore
		this['value'] = this['value'] || [];
	};

	/** 預設的資料處理器：將資料推入值陣列 */
	options.ondata = options.ondata || function (data)
	{
		// @ts-ignore
		this['value'] = this['value'] || [];
		// @ts-ignore
		const value = this['value'] as any[];

		value.push(data);

		/** 提供保留策略時，逾越極限即由最舊一端剪裁回上限，使 value 有界 */
		if (options.valueRetention && shouldTrimBounded(value.length, options.valueRetention))
		{
			/**
			 * 單次移除多餘項目：多次 shift 各自重搬整個陣列，
			 * 成本為多餘項目數 × 陣列長度，而 splice 只搬一次
			 */
			value.splice(0, value.length - options.valueRetention.limit);
		}
	};

	/** 未提供轉換函式時原樣保留每行資料 */
	const mapperFn = options.mapper || function (data, self, runtime)
	{
		return data;
	};

	let stream: IStreamLineWithValue<any>;

	/**
	 * 工廠回傳的 IStreamLine 未宣告可迭代性（執行期為可讀的轉換串流），
	 * 於此收窄為掛載 value 之後的帶值串流
	 */
	stream = fnCreateStreamLine(source, function (line)
	{
		/**
		 * 以 (line, self, runtime) 呼叫來源轉換函式，
		 * 使 hook 得以取得所屬串流與共享的執行期狀態
		 */
		return mapperFn(line, stream, runtime);
	}, {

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
	}) as IStreamLineWithValue<any>;

	/** 掛載執行期物件，供完成回呼於載入完成後取用 */
	// @ts-ignore
	stream['pipeRuntime'] = runtime;

	return stream;
}

/**
 * 建立載入串流
 *
 * 建立一個可讀串流，載入資料並收集解析後的資料。
 * 此函式是字典載入器的主要進入點，用於非同步載入字典。
 *
 * @template T - 資料類型
 * @param {ILineInput} file - 檔案路徑或可讀串流
 * @param {ILoadStreamOptions<T>} options - 載入串流選項
 * @returns {IStreamLineWithValue<T>} 帶值的串流
 */
export function createLoadStream<T>(file: ILineInput, options: ILoadStreamOptions<T> = {}): IStreamLineWithValue<T>
{
	return createLoadStreamBy(file, options, createStreamLine);
}

export default createLoadStream;