import { readFileSync } from 'fs';
import { PassThrough } from 'stream';
import { ReadableFromAsyncSource, ReadableFromSource, type ILineInput, type ILineInputSync } from '@novel-segment/stream-loader-core/line';
import { createReadStreamSync } from '@novel-segment/stream-loader-core/sync';

/**
 * 建立單一檔案的各型態載入來源
 *
 * 同一份內容以檔案路徑、字串、行陣列與迭代器四種形式表達，
 * 統一以建立函式回傳，供載入方法 × 載入來源的組合矩陣逐一呼叫。
 * 非檔案來源每次呼叫皆建立新實例，避免迭代器來源被重複消耗；
 * 檔案內容不可變，僅讀取一次並由各非檔案來源共用。
 *
 * @param {string} file - 檔案路徑
 * @returns 各型態的載入來源建立函式，依可用的載入方法分組
 */
export function createLoadSources(file: string)
{
	/** 檔案內容：內容不可變，僅讀取一次供各非檔案來源共用 */
	let content: string | undefined;

	function readContent()
	{
		return content ??= readFileSync(file, 'utf8');
	}

	/** 讀取檔案各行 */
	function readLines()
	{
		const lines = readContent().split('\n');

		/** 來源以換行結尾時，split 會多出一個空字串尾元素 */
		if (lines[lines.length - 1] === '')
		{
			lines.pop();
		}

		return lines;
	}

	const common = {
		file: (): ILineInputSync => file,
		string: (): ILineInputSync => new ReadableFromSource(readContent()),
		lines: (): ILineInputSync => new ReadableFromSource(readLines()),
		iterator: (): ILineInputSync => new ReadableFromSource((function* ()
		{
			yield* readLines();
		})()),
	};

	return {
		/** sync 與 async 載入方法皆可用的來源 */
		sync: common,

		/**
		 * async 載入方法另接受的來源：
		 * 一般可讀串流無檔案路徑與檔案描述符，用以覆蓋逐行轉換的來源尺寸判斷分支；
		 * sync 讀取器建立的串流則驗證 sync 來源得交由 async 載入方法驅動；
		 * async 行來源則驗證 AsyncGenerator 得直接作為入參或經包裝後傳入
		 */
		async: {
			...common,
			readable: (): ILineInput =>
			{
				const pass = new PassThrough();
				pass.end(readContent());
				return pass;
			},
			syncStream: (): ILineInput => createReadStreamSync(file),
			asyncGen: (): ILineInput => (async function* ()
			{
				yield* readLines();
			})(),
			asyncSource: (): ILineInput => new ReadableFromAsyncSource((async function* ()
			{
				yield* readLines();
			})()),
		},
	};
}
