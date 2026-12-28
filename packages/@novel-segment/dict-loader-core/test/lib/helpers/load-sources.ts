import { readFileSync } from 'fs';
import { PassThrough } from 'stream';
import { ReadableFromSource, type ILineInput, type ILineInputSync } from '@novel-segment/stream-loader-core/line';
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
		/** 同步與非同步載入方法皆可用的來源 */
		sync: common,

		/**
		 * 非同步載入方法另接受的來源：
		 * 一般可讀串流無檔案路徑與檔案描述符，用以覆蓋逐行轉換的來源尺寸判斷分支；
		 * 同步讀取器建立的串流則驗證同步來源得交由非同步載入方法驅動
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
		},
	};
}
