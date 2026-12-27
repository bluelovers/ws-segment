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
import { IOptions, IStreamLine, IStreamLineWithValue, pipeStreamLine } from './line';
import { createLoadStreamBy, ILoadStreamOptions } from './stream';

/**
 * 建立同步載入串流
 *
 * 建立一個可讀串流，同步載入檔案並收集解析後的資料。
 * 此函式是字典載入器的同步版本，適用於需要阻塞式載入的場景。
 *
 * @template T - 資料類型
 * @param {string} file - 檔案路徑
 * @param {ILoadStreamOptions<T>} options - 載入串流選項
 * @returns {IStreamLineWithValue<T>} 帶值的串流
 */
export function createLoadStreamSync<T>(file: string, options: ILoadStreamOptions<T> = {}): IStreamLineWithValue<T>
{
	let stream = createLoadStreamBy(file, options, createStreamLineSync);

	/** 執行同步串流，開始讀取檔案 */
	// @ts-ignore
	stream.pipeFrom['run']();

	return stream;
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