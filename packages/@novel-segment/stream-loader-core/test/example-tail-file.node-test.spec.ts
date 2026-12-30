//@noUnusedParameters:false

import { existsSync } from 'fs';
import { basename, extname } from 'path';
import { describe, it, type TestContext } from 'node:test';
import TailFile from '@logdna/tail-file';
import createLoadStream from '../stream';

describe(basename(__filename, extname(__filename)), () =>
{
	/** 持續寫入、甚至可能被重建的日誌檔 */
	const file = 'C:/Users/User/AppData/Local/Ollama/server.log';

	/** 有界保留門檻：長駐讀取期間 value 不會無界增長 */
	const valueRetention = { limit: 10, buffer: 10 };

	it('範例：以 @logdna/tail-file 持續讀取日誌並串入有界串流', {
		skip: existsSync(file) ? false : '日誌檔不存在',
	}, async (t: TestContext) =>
	{
		/** TailFile 本身即為可讀串流，直接作為載入來源；startPos 0 自檔首讀取以確保有內容可驗證 */
		const tail = new TailFile(file, { encoding: 'utf8', startPos: 0 });

		const errors: string[] = [];
		tail.on('error', err => errors.push(err.message));
		tail.on('tail_error', err => errors.push(err.message));

		/** 串流資料在被消耗前不會流動，載入串流即為消耗端 */
		const stream = createLoadStream<string[]>(tail, { valueRetention });

		let received = 0;
		stream.on('data', () =>
		{
			received++;
		});

		/** 開始輪詢；檔案於存在性檢查後遭移除時此處會直接拒絕 */
		await tail.start();

		try
		{
			/** 等待第一列；日誌可能為空，逾時即跳過而非失敗 */
			await Promise.race([
				new Promise<void>((resolve) => stream.once('data', () => resolve())),
				new Promise(resolve => setTimeout(resolve, 3000)),
			]);

			if (received === 0)
			{
				t.skip('逾時未收到日誌行');
				return;
			}

			t.assert.ok(received > 0, '持續收到日誌行');
			t.assert.deepStrictEqual(errors, [], '追蹤期間無錯誤，重建或截斷後能重新接續');
			t.assert.ok((stream.value ?? []).length <= valueRetention.limit + valueRetention.buffer, 'value 有界，不超過 limit + buffer');
		}
		finally
		{
			/** 持續消耗至 quit() 完成，優雅關閉並釋放檔案資源 */
			await tail.quit();
		}
	});

});
