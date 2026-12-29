/**
 * 字典載入器核心模組 (Dictionary Loader Core)
 *
 * 提供字典載入器的基礎類別與工具函式。
 */

import Bluebird from 'bluebird';
import { LF } from 'crlf-normalize';
import { wrapStreamToPromise, type ILineInput, type ILineInputSync, type IStreamLineWithValue } from '@novel-segment/stream-loader-core/line';
import { type IBoundedOptions } from '@novel-segment/stream-loader-core/lru';
import createLoadStream, { type ICallback, type ILoadStreamOptions, type IRuntime } from '@novel-segment/stream-loader-core/stream';
import createLoadStreamSync, { type IStreamLineWithValueSync } from '@novel-segment/stream-loader-core/sync';
import { autobind } from 'core-decorators';

export type {
	IRuntime,
	ICallback,
	ILineInput,
	ILineInputSync,
	IBoundedOptions,
	IStreamLineWithValue,
	IStreamLineWithValueSync,
}

/**
 * 載入器選項介面
 *
 * 定義字典載入器的設定選項。
 *
 * @template T - 載入資料陣列的類型
 * @template R - 每行資料的類型
 * @template TRuntime - 執行期物件 (Runtime) 類型，約束各 hook 接收的 runtime 型別
 */
export type IOptions<T = any, R = any, TRuntime extends IRuntime = IRuntime> = {

	/**
	 * 解析行函式
	 *
	 * 自訂解析字典檔案每行的函式。
	 * 第二參數為預設解析函式，其後為載入器實例與本次載入的執行期物件。
	 */
	parseLine?(input: string, oldFn?: (input: string) => R, self?: LoaderClass<T, R, TRuntime>, runtime?: TRuntime): R,

	/**
	 * 映射函式
	 *
	 * 解析後轉換每行的函式；接收行內容、載入器實例與執行期物件。
	 */
	mapper?(line, self?: LoaderClass<T, R, TRuntime>, runtime?: TRuntime),

	/**
	 * 過濾函式
	 *
	 * 解析前過濾行的函式；接收行內容、載入器實例與執行期物件。
	 * 返回 undefined 或 null 可跳過該行。
	 */
	filter?(line, self?: LoaderClass<T, R, TRuntime>, runtime?: TRuntime),

	/**
	 * 執行期物件 (Runtime)
	 *
	 * 由呼叫端注入的本次載入共享狀態；未提供時於建立串流時自行建立。
	 */
	runtime?: TRuntime,

	/**
	 * value 保留策略 (Value Retention)
	 *
	 * 提供時 value 以有界陣列累積，逾越 limit + buffer 時由最舊一端剪裁回 limit，
	 * 使長時間載入的 value 不會無界增長；淘汰依加入順序決定。
	 */
	valueRetention?: IBoundedOptions,

	/**
	 * 字串化行函式
	 *
	 * 將資料轉換回字串格式的函式。
	 */
	stringifyLine?(data: R): string,

};

/**
 * 載入器類別
 *
 * 字典載入器的基礎類別，提供檔案載入、
 * 行解析與序列化功能。
 *
 * @template T - 載入資料陣列的類型
 * @template TRow - 每行資料的類型
 * @template TRuntime - 執行期物件 (Runtime) 類型，約束各 hook 接收的 runtime 型別
 */
@autobind
export class LoaderClass<T = any, TRow = any, TRuntime extends IRuntime = IRuntime>
{
	/**
	 * 預設載入方法別名
	 */
	public default = this.load;

	/**
	 * 預設選項
	 *
	 * 建構子會將選項中的 mapper 寫入此處，故須以空物件起始。
	 */
	protected defaultOptions: IOptions<T, TRow, TRuntime> = {};

	/**
	 * 建構子
	 *
	 * 使用自訂選項初始化載入器。
	 *
	 * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
	 * @param {...any} argv - 額外參數
	 */
	constructor(options: IOptions<T, TRow, TRuntime> = {}, ...argv)
	{
		if (options.parseLine)
		{
			this.parseLine = options.parseLine.bind(this);
		}

		if (options.stringifyLine)
		{
			this.stringifyLine = options.stringifyLine.bind(this);
		}

		if (options.filter)
		{
			this.filter = options.filter.bind(this);
		}

		if (options.mapper)
		{
			this.defaultOptions.mapper = options.mapper.bind(this);
		}
	}

	/**
	 * 建立新的載入器實例
	 *
	 * 建立載入器實例的靜態工廠方法。
	 *
	 * @template T - 載入資料陣列的類型
	 * @template TRow - 每行資料的類型
	 * @template TRuntime - 執行期物件 (Runtime) 類型
	 * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
	 * @param {...any} argv - 額外參數
	 * @returns {LoaderClass<T, TRow, TRuntime>} 新的載入器實例
	 */
	static create<T = any, TRow = any, TRuntime extends IRuntime = IRuntime>(options: IOptions<T, TRow, TRuntime> = {}, ...argv): LoaderClass<T, TRow, TRuntime>
	{
		return new this(options, ...argv);
	}

	/**
	 * 解析單行
	 *
	 * 將字典檔案的一行解析為資料行。
	 * 覆寫此方法以實作自訂解析邏輯。
	 *
	 * @param {string} input - 行內容
	 * @returns {TRow} 解析後的資料行
	 */
	parseLine(input: string): TRow
	{
		return input as any as TRow
	}

	/**
	 * 字串化資料行
	 *
	 * 將資料行轉換回字串格式。
	 *
	 * @param {TRow} data - 要字串化的資料行
	 * @returns {string} 字串表示
	 */
	stringifyLine(data: TRow): string
	{
		return data.toString();
	}

	/**
	 * 序列化資料陣列
	 *
	 * 將資料行陣列轉換為字串。
	 *
	 * @param {TRow[]} data - 要序列化的資料陣列
	 * @returns {string} 序列化後的字串
	 */
	serialize(data: TRow[]): string
	{
		let self = this;

		return data.map(function (d)
		{
			return self.stringifyLine(d);
		}).join(LF);
	}

	/**
	 * 過濾行
	 *
	 * 解析前過濾行。
	 * 返回 undefined 或 null 可跳過該行。
	 *
	 * @param {string} input - 行內容
	 * @returns {string | undefined | null} 過濾後的行或 undefined 以跳過
	 */
	filter(input: string)
	{
		return input
	}

	/**
	 * 非同步載入字典
	 *
	 * 載入字典檔案並返回 Promise。
	 *
	 * @param {ILineInput} file - 檔案路徑或可讀串流
	 * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
	 * @returns {Bluebird<T>} 解析為載入資料的 Promise
	 */
	load(file: ILineInput, options: IOptions<T, TRow, TRuntime> = {}): Bluebird<T>
	{
		return wrapStreamToPromise(this.loadStream(file, options))
			.then(function (stream: IStreamLineWithValue<T>)
			{
				return stream.value;
			})
			;
	}

	/**
	 * 同步載入字典
	 *
	 * 同步載入字典檔案。
	 *
	 * @param {ILineInputSync} file - 檔案路徑或可同步驅動的行來源串流
	 * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
	 * @returns {T} 載入的資料
	 */
	loadSync(file: ILineInputSync, options: IOptions<T, TRow, TRuntime> = {})
	{
		let r = this.loadStreamSync(file, options);
		let value = r.value;
		/** 嘗試手動清除記憶體使用 */
		r = undefined;
		return value;
	}

	/**
	 * 以同步生成器載入字典
	 *
	 * 以同步生成器 (Sync Generator) 逐列產出字典資料，便於以 for...of 逐列處理。
	 * 內部以同步載入取得完整資料後再逐列產出。
	 *
	 * @param {ILineInputSync} file - 檔案路徑或可同步驅動的行來源串流
	 * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
	 * @returns {Generator<TRow, void, undefined>} 逐列產出資料行的生成器
	 */
	*loadIterableSync(file: ILineInputSync, options: IOptions<T, TRow, TRuntime> = {}): Generator<TRow, void, undefined>
	{
		let stream = this.loadSync(file, options) as unknown as Iterable<TRow>;

		for (let row of stream)
		{
			yield row;
		}
	}

	/**
	 * 以非同步生成器載入字典
	 *
	 * 以非同步生成器 (Async Generator) 於讀取過程中逐列交付資料行，
	 * 適合大型檔案的逐列處理，無需先載入完整資料。
	 *
	 * @param {ILineInput} file - 檔案路徑或可讀串流
	 * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
	 * @returns {AsyncGenerator<TRow, void, undefined>} 逐列產出資料行的非同步生成器
	 */
	async *loadIterableAsync(file: ILineInput, options: IOptions<T, TRow, TRuntime> = {}): AsyncGenerator<TRow, void, undefined>
	{
		let stream = this.loadStream(file, options) as unknown as AsyncIterable<TRow>;

		for await (let row of stream)
		{
			yield row;
		}
	}

	/**
	 * 以串流方式載入字典
	 *
	 * 建立可讀取串流以載入字典檔案。
	 *
	 * @param {ILineInput} file - 檔案路徑或可讀串流
	 * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
	 * @param {ICallback<T>} callback - 完成回呼
	 * @returns {IStreamLineWithValue<T>} 帶有值的串流
	 */
	loadStream(file: ILineInput, options: IOptions<T, TRow, TRuntime> = {}, callback?: ICallback<T>)
	{
		return this._createStream(createLoadStream, file, options, callback)
	}

	/**
	 * 以同步串流方式載入字典
	 *
	 * 建立可讀取串流以同步載入字典檔案。
	 * 返回的串流已載入完畢，可直接以 for...of 逐列取得資料行。
	 *
	 * @param {ILineInputSync} file - 檔案路徑或可同步驅動的行來源串流
	 * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
	 * @param {ICallback<T>} callback - 完成回呼
	 * @returns {IStreamLineWithValueSync<T>} 帶有值且可同步迭代的串流
	 */
	loadStreamSync(file: ILineInputSync, options: IOptions<T, TRow, TRuntime> = {}, callback?: ICallback<T>): IStreamLineWithValueSync<T>
	{
		return this._createStream(createLoadStreamSync, file, options, callback) as IStreamLineWithValueSync<T>;
	}

	/**
	 * 內部方法：建立串流
	 *
	 * 使用提供的串流工廠函式建立串流。
	 * 輸入型別隨所選工廠推導，同步工廠僅接受可同步驅動的來源。
	 *
	 * @protected
	 * @template T
	 * @template TFile - 輸入型別，由串流工廠與入參共同推導
	 * @param {(file: TFile, options?: ILoadStreamOptions<T>) => IStreamLineWithValue<T>} fnStream - 串流工廠函式
	 * @param {TFile} file - 檔案路徑或可讀串流
	 * @param {IOptions<T, TRow, TRuntime>} options - 載入器選項
	 * @param {ICallback<T>} callback - 完成回呼
	 * @returns {IStreamLineWithValue<T>} 帶有值的串流
	 */
	protected _createStream<T, TFile extends ILineInput>(
		fnStream: (file: TFile, options?: ILoadStreamOptions<T>) => IStreamLineWithValue<T>,
		file: TFile,
		options: IOptions<T, TRow, TRuntime> = {},
		callback?: ICallback<T>
	)
	{
		let self = this;

		let opts = Object.assign({}, this.defaultOptions, options);

		let parseLine = opts.parseLine || self.parseLine;
		let filter = opts.filter || self.filter;

		opts.parseLine = parseLine;

		/**
		 * 本次載入的執行期物件：優先採用呼叫端注入的實例，
		 * 注入串流層後於各 hook 間共享，
		 * 供分析器累積跨行狀態（例如以續行判斷目前行所屬的群組）
		 */
		let runtime: TRuntime = opts.runtime = opts.runtime || ({} as TRuntime);

		let mapperFn = opts.mapper;

		let stream = fnStream(file, {

			callback,

			runtime,

			valueRetention: opts.valueRetention,

			mapper: mapperFn
				? function mapper(line)
				{
					return mapperFn(line, self, runtime);
				}
				: function mapper(line)
				{
					if (filter)
					{
						line = filter(line, self, runtime);
					}

					if (line)
					{
						// @ts-ignore
						return parseLine(line, self.parseLine, self, runtime);
					}
				},

		});

		// @ts-ignore
		stream['pipeLoader'] = self;
		// @ts-ignore
		stream['pipeRuntimeOptions'] = opts;

		return stream;
	}
}

export default LoaderClass;
