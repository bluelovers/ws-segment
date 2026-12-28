//@noUnusedParameters:false

import { createReadStream, readFileSync } from 'fs';
import { basename, extname, resolve } from 'path';
import { PassThrough } from 'stream';
import { describe, it, type TestContext } from 'node:test';
import { createReadStreamSync } from '@novel-segment/stream-loader-core/sync';
import { LoaderClass } from '../index';
import { __TEST_FIXTURES } from './__root';

describe(basename(__filename, extname(__filename)), () =>
{
	const file = resolve(__TEST_FIXTURES, 'slot-log.txt');

	/** 共用載入器：實例本身無跨次載入的可變狀態，僅設定共用 */
	const loader = LoaderClass.create<string[], string>();

	/** 基準資料：以檔案路徑 async 載入取得，僅讀取一次 */
	let reference: Promise<string[]> | undefined;

	function loadReference()
	{
		return reference ??= loader.load(file);
	}

	/** sync 來源：由 sync 讀取器建立，具備 run() 得 sync 驅動，亦交由 async 載入方法驅動 */
	function createSyncStream()
	{
		return createReadStreamSync(file);
	}

	/**
	 * async 來源：皆不具可同步驅動的 run()，僅得用於 async 載入方法
	 *
	 * 每次呼叫建立新實例，避免同一實例被重複消耗。
	 */
	function createAsyncSources()
	{
		const content = readFileSync(file, 'utf8');

		const pass = new PassThrough();
		pass.end(content);

		return {
			fs: createReadStream(file),
			pass,
			gen: (async function* ()
			{
				yield* content.split('\n');
			})(),
		};
	}

	/** 執行並回傳所拋出的錯誤；未拋錯則回傳 undefined */
	function captureError(fn: () => unknown)
	{
		try
		{
			fn();
		}
		catch (e)
		{
			return e;
		}

		return undefined;
	}

	describe('sync 串流交由 async 載入方法', () =>
	{
		it('load 載入與基準一致', async (t: TestContext) =>
		{
			t.assert.deepEqual(await loader.load(createSyncStream()), await loadReference());
		});

		it('loadIterableAsync 逐列產出與基準一致', async (t: TestContext) =>
		{
			const rows: string[] = [];

			for await (const row of loader.loadIterableAsync(createSyncStream()))
			{
				rows.push(row);
			}

			t.assert.deepEqual(rows, await loadReference());
		});

		it('loadStream 無回呼時可 for await 逐列取值', async (t: TestContext) =>
		{
			const rows: string[] = [];

			for await (const row of loader.loadStream(createSyncStream()))
			{
				rows.push(row);
			}

			t.assert.deepEqual(rows, await loadReference());
		});

		it('loadStream 有回呼時交付與基準一致的值', async (t: TestContext) =>
		{
			const value = await new Promise<string[]>((resolvePromise, reject) =>
			{
				loader.loadStream(createSyncStream(), {}, (err, data) =>
				{
					if (err)
					{
						reject(err);
						return;
					}

					resolvePromise(data);
				});
			});

			t.assert.deepEqual(value, await loadReference());
		});
	});

	describe('async 來源誤用於 sync 載入方法', () =>
	{
		for (const name of ['fs', 'pass', 'gen'] as const)
		{
			it(`loadSync 拒絕 ${name} 來源`, (t: TestContext) =>
			{
				const streams = createAsyncSources();

				const err = captureError(() =>
				{
					// @ts-expect-error async 串流不可代入 sync 載入方法的入參 ILineInputSync
					loader.loadSync(streams[name]);
				});

				t.assert.ok(err instanceof Error, 'sync 載入應拒絕 async 來源');
				t.assert.snapshot(String(err));
			});

			it(`loadIterableSync 拒絕 ${name} 來源`, (t: TestContext) =>
			{
				const streams = createAsyncSources();

				const err = captureError(() =>
				{
					// @ts-expect-error async 串流不可代入 sync 載入方法的入參 ILineInputSync
					[...loader.loadIterableSync(streams[name])];
				});

				t.assert.ok(err instanceof Error, 'sync 生成器應拒絕 async 來源');
				t.assert.snapshot(String(err));
			});

			it(`loadStreamSync 拒絕 ${name} 來源`, (t: TestContext) =>
			{
				const streams = createAsyncSources();

				const err = captureError(() =>
				{
					// @ts-expect-error async 串流不可代入 sync 載入方法的入參 ILineInputSync
					loader.loadStreamSync(streams[name]);
				});

				t.assert.ok(err instanceof Error, 'sync 串流應拒絕 async 來源');
				t.assert.snapshot(String(err));
			});
		}
	});

});
