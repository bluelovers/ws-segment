/**
 * 同步串流載入器模組 (Synchronous Stream Loader)
 *
 * 提供字典檔案的同步串流載入功能。
 * 使用自訂的同步可讀串流實作，允許在需要同步操作的場景下使用串流 API。
 */

import { Readable } from 'stream';
import { openSync, readSync } from 'fs';
import { resolve } from 'path';
import EventEmitter from 'events';
import { ILineSource, IOptions, IStreamLine, IStreamLineWithValue, createStreamLineFrom, pipeStreamLine } from './line';
import { createLoadStreamBy, ILoadStreamOptions } from './stream';

/**
 * 同步載入串流類型
 *
 * 同步串流於建立時即完成整檔讀取與值收集，
 * 除既有串流介面外並提供同步迭代器，可直接以 for...of 逐列取得值。
 *
 * @template T - 值的類型；為陣列型別時迭代器逐列交付其元素
 */
export type IStreamLineWithValueSync<T> = IStreamLineWithValue<T> & {

	/**
	 * 同步迭代器
	 *
	 * 迭代本次載入已收集的值陣列 (value)，可重複迭代。
	 */
	[Symbol.iterator](): IterableIterator<T extends readonly (infer R)[] ? R : T>,

};

/**
 * 完成同步載入串流
 *
 * 掛上同步迭代器並驅動來源至結尾；
 * 檔案來源與非檔案來源共用此收尾流程，差異僅在逐行串流的建立方式。
 *
 * @template T - 資料類型
 * @param {IStreamLineWithValue<T>} stream - 逐行串流
 * @returns {IStreamLineWithValueSync<T>} 帶值且可同步迭代的串流
 */
function finishLoadStreamSync<T>(stream: IStreamLineWithValue<T>): IStreamLineWithValueSync<T>
{
	let s = stream as IStreamLineWithValueSync<T>;

	/**
	 * 掛上同步迭代器：於迭代時讀取已收集的值陣列，
	 * 同步串流經 run() 後即完成整檔收集
	 */
	s[Symbol.iterator] = function* ()
	{
		/** 值型別未約束為陣列，以 any 承接以迭代已收集的值 */
		yield* (s.value ?? []) as any;
	};

	/** 執行同步串流，開始讀取來源 */
	// @ts-ignore
	s.pipeFrom['run']();

	return s;
}

/**
 * 建立同步載入串流
 *
 * 建立一個可讀串流，同步載入檔案並收集解析後的資料。
 * 此函式是字典載入器的同步版本，適用於需要阻塞式載入的場景。
 *
 * @template T - 資料類型
 * @param {string} file - 檔案路徑
 * @param {ILoadStreamOptions<T>} options - 載入串流選項
 * @returns {IStreamLineWithValueSync<T>} 帶值且可同步迭代的串流
 */
export function createLoadStreamSync<T>(file: string, options: ILoadStreamOptions<T> = {}): IStreamLineWithValueSync<T>
{
	return finishLoadStreamSync(createLoadStreamBy(file, options, createStreamLineSync));
}

/**
 * 建立同步載入串流（非檔案來源）
 *
 * 以字串內容或迭代器為來源同步載入，不讀取檔案；
 * 建立即完成來源讀取，回傳的串流可直接以 for...of 逐列取值。
 *
 * @template T - 資料類型
 * @param {ILineSource} source - 字串內容或迭代器來源
 * @param {ILoadStreamOptions<T>} options - 載入串流選項
 * @returns {IStreamLineWithValueSync<T>} 帶值且可同步迭代的串流
 */
export function createLoadStreamFromSync<T>(source: ILineSource, options: ILoadStreamOptions<T> = {}): IStreamLineWithValueSync<T>
{
	return finishLoadStreamSync(createLoadStreamBy(source, options, createStreamLineFrom));
}

/**
 * 建立同步逐行串流讀取器
 *
 * @param {string} file - 檔案路徑
 * @param {IOptions} options - 串流選項
 * @returns {IStreamLine} 逐行串流
 */
export function createStreamLineSync(file: string, options: IOptions): IStreamLine

/**
 * 建立同步逐行串流讀取器
 *
 * @param {string} file - 檔案路徑
 * @param {Function} [fn] - 選擇性的每行轉換函式
 * @param {IOptions} [options] - 串流選項
 * @returns {IStreamLine} 逐行串流
 */
export function createStreamLineSync(file: string, fn?: (data: string) => any, options?: IOptions): IStreamLine

export function createStreamLineSync(file: string, fn?, options?: IOptions)
{
	return pipeStreamLine(createReadStreamSync(file), fn, options);
}

/**
 * 建立同步可讀串流
 *
 * @param {string} file - 檔案路徑
 * @returns {ReadableSync} 同步可讀串流
 */
export function createReadStreamSync(file: string)
{
	return new ReadableSync(file);
}

/**
 * 同步可讀串流類別
 *
 * 自訂的 Readable 串流實作，以同步方式讀取檔案。
 * 這允許在需要同步操作的場景下使用串流 API 處理檔案。
 */
export class ReadableSync extends Readable
{
	/**
	 * 檔案描述符
	 */
	protected fd: number = null;

	/**
	 * 檔案開啟旗標
	 */
	protected flags: string | number = 'r';

	/**
	 * 已讀取的總位元組數
	 */
	public bytesRead: number = 0;

	/**
	 * 檔案路徑
	 */
	public path: string;

	/**
	 * 檔案結尾旗標
	 */
	protected fdEnd: boolean;

	/**
	 * 串流選項
	 */
	protected options = {
		/**
		 * 每次讀取操作的區塊大小
		 */
		readChunk: 1024,
	};

	/**
	 * 建構子
	 *
	 * 初始化同步可讀串流。
	 *
	 * @param {string} file - 檔案路徑或檔案描述符
	 */
	constructor(file: string)
	{
		super();

		this.path = file;

		if (typeof file === 'number')
		{
			this.fd = file;
		}
		else
		{
			if (typeof file == 'string')
			{
				this.path = resolve(file);
			}

			this.fd = openSync(this.path, this.flags);
		}

		/** 以暫停狀態啟動，等待 run() 方法被呼叫 */
		this.pause();
	}

	/**
	 * 內部讀取方法
	 *
	 * 同步讀取檔案中的所有資料。
	 * 此方法會被串流機制呼叫，將資料推入串流佇列。
	 *
	 * @override
	 * @param {number} size - 建議的讀取大小
	 * @returns {Buffer} 讀取的資料
	 */
	override _read(size: number): Buffer
	{
		let buffers: Buffer[] = [];
		let bytesRead: Buffer;

		/** 以區塊為單位讀取所有資料 */
		do
		{
			bytesRead = this.__read(size);

			if (bytesRead !== null)
			{
				buffers.push(bytesRead);
			}
		}
		while (bytesRead !== null);

		let bufferData = Buffer.concat(buffers);

		this.push(bufferData);
		//this._destroy(null, () => undefined);

		return bufferData;
	}

	/**
	 * 低階讀取方法
	 *
	 * 從檔案讀取單一區塊的資料。
	 * 此方法執行實際的檔案讀取操作。
	 *
	 * @param {number} size - 建議的讀取大小
	 * @returns {Buffer | null} 讀取的資料，若到達 EOF 則返回 null
	 */
	__read(size: number): Buffer
	{
		/** 建立讀取用的緩衝區 */
		//let readBuffer = new Buffer(this.options.readChunk);
		let readBuffer = Buffer.alloc(this.options.readChunk);

		let bytesRead = readSync(this.fd, readBuffer, 0, this.options.readChunk, this.bytesRead);

		/** 檢查是否到達檔案結尾 */
		if (bytesRead === 0)
		{
			this.fdEnd = true;
			return null;
		}

		this.bytesRead += bytesRead;

		/** 若為部分讀取，裁切緩衝區至實際讀取大小 */
		if (bytesRead < this.options.readChunk) {
			this.fdEnd = true;
			readBuffer = readBuffer.slice(0, bytesRead);
		}

		return readBuffer;
	}

	/**
	 * 執行串流
	 *
	 * 啟動同步讀取程序。
	 * 發出 'ready' 事件並讀取所有資料直到 EOF。
	 *
	 * @returns {this} 返回此實例
	 */
	run()
	{
		this.resume();

		this.emit('ready', this);

		let i = 0;

		/** 持續讀取直到檔案結尾 */
		while (!this.fdEnd)
		{
			let k = this.read();
		}

		//let bufferData = this.__read(this.options.readChunk);
		//this.emit('data', bufferData);

		return this;
	}
}

export default createLoadStreamSync;