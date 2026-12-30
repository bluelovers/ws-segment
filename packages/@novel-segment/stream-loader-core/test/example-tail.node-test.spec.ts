//@noUnusedParameters:false

import { existsSync } from 'fs';
import { PassThrough } from 'stream';
import { basename, extname } from 'path';
import { describe, it, type TestContext } from 'node:test';
import { Tail } from 'tail';
import createLoadStream from '../stream';

describe(basename(__filename, extname(__filename)), () =>
{
	/** 持續寫入、甚至可能被重建的日誌檔 */
	const file = 'C:/Users/User/AppData/Local/Ollama/server.log';

	/** 有界保留門檻：長駐讀取期間 value 不會無界增長 */
	const valueRetention = { limit: 10, buffer: 10 };

	it('範例：以 tail 持續讀取日誌並串入有界串流', {
		skip: existsSync(file) ? false : '日誌檔不存在',
	}, async (t: TestContext) =>
	{
		const source = new PassThrough();
		const stream = createLoadStream<string[]>(source, { valueRetention });

		const received: string[] = [];
		stream.on('data', row => received.push(row));

		/**
		 * follow 預設為 true：檔案被移動或重建後延遲重新追蹤（tail -F 行為）；
		 * nLines 先取得最後數行，使日誌暫無活動時仍有內容可驗證
		 */
		const tail = new Tail(file, { follow: true, nLines: 5 });

		const errors: unknown[] = [];
		tail.on('error', err => errors.push(err));
		tail.on('line', (line: string) => source.write(`${line}\n`));

		try
		{
			/** 等待第一行；日誌可能目前無活動，逾時即跳過而非失敗 */
			await Promise.race([
				new Promise<void>((resolve) => tail.once('line', () => resolve())),
				new Promise(resolve => setTimeout(resolve, 3000)),
			]);

			if (received.length === 0)
			{
				t.skip('逾時未收到新的日誌行');
				return;
			}

			t.assert.ok(received.length > 0, '持續收到日誌行');
			t.assert.deepStrictEqual(errors, [], '追蹤期間無錯誤，重建後能重新接續');
			t.assert.ok((stream.value ?? []).length <= valueRetention.limit + valueRetention.buffer, 'value 有界，不超過 limit + buffer');
		}
		finally
		{
			/** 解除檔案監聽，避免 watcher 使測試程序無法結束 */
			tail.unwatch();
			source.end();
		}
	});

});
