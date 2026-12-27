/**
 * 串流逐行讀取模組 (Stream Line Reader)
 *
 * 提供使用串流逐行讀取檔案的工具函式，支援非同步與同步操作。
 * 此模組是字典載入器的核心元件，用於高效處理大型字典檔案。
 */

import { fstatSync, statSync, Stats } from 'fs';
import split2 from 'split2';
import { isAbsolute, resolve } from 'path';
import Bluebird from 'bluebird';
import stream from 'stream';
import { createReadStream, IPipe } from 'stream-pipe';
import { ReadStream } from 'stream-pipe/fs';

/**
 * 串流逐行選項介面
 *
 * 定義逐行讀取串流的設定選項，包含事件處理器與資料轉換函式。
 */
export type IOptions = {

	/**
	 * 每行資料的轉換函式
	 *
	 * 用於將每行原始字串轉換為目標格式。
	 * 若未提供，則保留原始字串格式。
	 *
	 * @param {string} data - 原始行資料
	 * @returns {any} 轉換後的資料
	 */
	mapper?(data: string),

	/**
	 * pipe 事件處理器
	 *
	 * 當來源串流連接到此串流時觸發。
	 *
	 * @param {*} src - 來源串流
	 */
	onpipe?(src),

	/**
	 * close 事件處理器
	 *
	 * 當串流關閉時觸發，表示資源已釋放。
	 *
	 * @param {...any[]} argv - 事件參數
	 */
	onclose?(...argv),

	/**
	 * finish 事件處理器
	 *
	 * 當所有資料已刷新到底層系統時觸發。
	 *
	 * @param {...any[]} argv - 事件參數
	 */
	onfinish?(...argv),

	/**
	 * ready 事件處理器
	 *
	 * 當串流準備好開始處理資料時觸發。
	 *
	 * @param {...any[]} argv - 事件參數
	 */
	onready?(...argv),

	/**
	 * data 事件處理器
	 *
	 * 當有新資料可用時觸發，每筆資料代表一行。
	 *
	 * @param {...any[]} argv - 事件參數
	 */
	ondata?(...argv),

}

/**
 * 建立逐行轉換串流
 *
 * 建立一個轉換串流，將輸入資料按行分割。
 * 這是處理文字檔案的基礎函式，可與任何可讀串流搭配使用。
 *
 * @param {Function} [fn] - 選擇性的每行轉換函式
 * @param {IOptions} [options] - 串流選項
 * @returns {IStreamLine} 逐行串流
 *
 * @example
 * // 基本使用
 * createReadStream('file.txt')
 *   .pipe(byLine())
 *   .on('data', line => console.log(line));
 *
 * @example
 * // 使用轉換函式
 * createReadStream('file.txt')
 *   .pipe(byLine(line => line.trim()))
 *   .on('data', line => console.log(line));
 */
export function byLine(fn?, options: IOptions = {})
{
	if (typeof fn == 'object')
	{
		[options, fn] = [fn, undefined];
	}

	fn = fn || options.mapper;

	// @ts-ignore
	let wts = split2(fn) as IStreamLine;

	wts.on('pipe', function (src)
	{
		// @ts-ignore
		const self = this;

		/** 儲存來源串流的參考，用於後續追蹤與控制 */
		// @ts-ignore
		this['pipeFrom'] = src;
		let pipeStat = null as Stats;

		/**
		 * 判斷檔案大小以支援進度追蹤功能
		 * 依序嘗試不同方式取得檔案大小：bytesTotal 屬性、檔案描述符、檔案路徑
		 */
		if (typeof src['bytesTotal'] == 'number')
		{
			self['bytesSize'] = src['bytesTotal'];
		}
		else if (src['fd'])
		{
			pipeStat = fstatSync(src['fd']);

			self['bytesSize'] = pipeStat.size;
		}
		else if (src['path'])
		{
			let p: string = src['path'];

			if (src['cwd'] && !isAbsolute(src['path']))
			{
				p = resolve(src['cwd'], src['path']);
			}

			pipeStat = statSync(p);

			self['bytesSize'] = pipeStat.size;
		}
		else
		{
			/** 無法取得檔案大小，設為 null */
			self['bytesSize'] = null;
		}

		// @ts-ignore
		this['pipeStat'] = pipeStat;

		/** 轉發來源串流的事件，確保外部可以監聽這些事件 */
		src
			['on']('close', function (...argv)
			{
				self['emit']('close', ...argv);
			})
			['on']('ready', function (...argv)
			{
				self['emit']('ready', ...argv);
			})
		;
	});

	/** 根據選項註冊事件處理器，支援 on* 格式的選項 */
	Object.keys(options)
		.forEach(function (key)
		{
			if (key.indexOf('on') == 0 && options[key])
			{
				wts.on(key.slice(2), options[key]);
			}
		})
	;

	return wts;
}

/**
 * 將來源串流接上逐行轉換
 *
 * 以來源串流驅動 byLine 逐行分割，為非同步與同步檔案讀取共用的接線方式。
 *
 * @param {any} src - 可讀來源串流
 * @param {Function} [fn] - 選擇性的每行轉換函式
 * @param {IOptions} [options] - 串流選項
 * @returns {IStreamLine} 逐行串流
 */
export function pipeStreamLine(src: any, fn?, options?: IOptions): IStreamLine
{
	return src.pipe(byLine(fn, options));
}

/**
 * 建立逐行串流讀取器
 *
 * 建立一個可讀串流，從檔案逐行輸出內容。
 * 這是讀取文字檔案的便利函式，內部使用 createReadStream 與 byLine。
 *
 * @param {string} file - 檔案路徑
 * @param {IOptions} options - 串流選項
 * @returns {IStreamLine} 逐行串流
 */
export function createStreamLine(file: string, options: IOptions): IStreamLine

/**
 * 建立逐行串流讀取器
 *
 * @param {string} file - 檔案路徑
 * @param {Function} [fn] - 選擇性的每行轉換函式
 * @param {IOptions} [options] - 串流選項
 * @returns {IStreamLine} 逐行串流
 */
export function createStreamLine(file: string, fn?: (data: string) => any, options?: IOptions): IStreamLine

export function createStreamLine(file: string, fn?, options?: IOptions)
{
	return pipeStreamLine(createReadStream(file), fn, options);
}

/**
 * 使用 Promise 讀取檔案行
 *
 * 建立一個包裝為 Promise 的串流，用於讀取檔案行。
 * Promise 會在串流關閉或完成時解析，適合需要等待處理完成的場景。
 *
 * @param {string} file - 檔案路徑
 * @param {IOptions} options - 串流選項
 * @returns {IPromiseStream<IStreamLine>} Promise 包裝的串流
 */
export function readFileLine(file: string, options: IOptions): IPromiseStream<IStreamLine>

/**
 * 使用 Promise 讀取檔案行
 *
 * @param {string} file - 檔案路徑
 * @param {Function} [fn] - 選擇性的每行轉換函式
 * @param {IOptions} [options] - 串流選項
 * @returns {IPromiseStream<IStreamLine>} Promise 包裝的串流
 */
export function readFileLine(file: string, fn?: (data: string) => any, options?: IOptions): IPromiseStream<IStreamLine>

export function readFileLine(file: string, fn?, options?: IOptions)
{
	return wrapStreamToPromise(createStreamLine(file, fn, options));
}

/**
 * 將串流包裝為 Promise
 *
 * 將串流包裝在 Promise 中，當串流關閉或完成時解析。
 * 這允許使用 async/await 語法等待串流處理完成。
 *
 * @template T - 串流類型
 * @param {T} stream - 要包裝的串流
 * @returns {IPromiseStream<T>} Promise 包裝的串流
 *
 * @example
 * const promiseStream = wrapStreamToPromise(createReadStream('file.txt'));
 * promiseStream.stream.on('data', chunk => console.log(chunk));
 * await promiseStream;
 */
export function wrapStreamToPromise<T extends NodeJS.WritableStream>(stream: T): IPromiseStream<T>
{
	let resolve, reject;

	let promise = new Bluebird(function ()
	{
		resolve = arguments[0];
		reject = arguments[1];
	}) as IPromiseStream<T>;

	stream
		.on('close', function (...argv)
		{
			// @ts-ignore
			resolve(this);
			//console.log('d.close', ...argv);
		})
		.on('finish', function (...argv)
		{
			// @ts-ignore
			resolve(this);
			//console.log('d.close', ...argv);
		})
		.on('error', function (...argv)
		{
			reject(...argv);
		})
	;

	promise.stream = stream;
	// @ts-ignore
	promise = promise.bind(stream);
	promise.stream = stream;

	return promise;
}

/**
 * 逐行串流類型
 *
 * 從檔案輸出行的串流類型定義。
 * 這是 IPipe 的特化類型，表示從 ReadStream 到 WritableStream 的管道。
 */
export type IStreamLine = IPipe<ReadStream, NodeJS.WritableStream>;

/**
 * 帶值的逐行串流類型
 *
 * 擴展 IStreamLine，增加 value 屬性用於儲存已載入的資料。
 * 這在字典載入器中用於收集所有行資料。
 *
 * @template T - 值的類型
 */
export type IStreamLineWithValue<T> = IStreamLine & {
	/**
	 * 已載入的資料
	 */
	value?: T,
};

/**
 * Promise 串流類型
 *
 * 具有 stream 屬性的 Promise 類型。
 * 允許同時使用 Promise 介面等待完成，以及透過 stream 屬性監聽事件。
 *
 * @template T - 串流類型
 */
export type IPromiseStream<T> = Bluebird<T> & {
	/**
	 * 關聯的串流實例
	 */
	stream: T,
};

/*
 * 使用範例:

let p = readFileLine('../.gitignore', {

	mapper(data: string)
	{
		return data;
	},

});

p.stream.on('data', function (data)
{
	console.log(data);
});

p.then(function (d: IPipe<ReadStream, NodeJS.WritableStream>)
{
	console.log(this === p.stream, d === this);
});
*/

export default exports as typeof import('./line');
