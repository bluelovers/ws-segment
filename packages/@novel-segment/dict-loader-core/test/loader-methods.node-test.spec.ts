//@noUnusedParameters:false

import { basename, extname, resolve } from 'path';
import { describe, it, type TestContext } from 'node:test';
import { type ILineInput, type ILineInputSync } from '@novel-segment/stream-loader-core/line';
import { LoaderClass } from '../index';
import { __TEST_FIXTURES } from './__root';
import { createLoadSources } from './lib/helpers/load-sources';

/** 載入來源建立函式：sync 與 async 載入方法的入參皆為此型別的子集 */
type ISourceFactory = () => ILineInput;

/** sync 載入來源建立函式：僅限可同步驅動的入參 */
type ISyncSourceFactory = () => ILineInputSync;

describe(basename(__filename, extname(__filename)), () =>
{
	const { sync: sources, async: asyncSources } = createLoadSources(resolve(__TEST_FIXTURES, 'slot-log.txt'));

	/**
	 * 共用載入器：實例本身無跨次載入的可變狀態（runtime 與選項副本皆於每次載入時建立），
	 * 各載入方法共用同一設定，結果方能互相比對
	 */
	const loader = LoaderClass.create<string[], string>();

	/** 基準資料：以檔案路徑 async 載入取得，僅讀取一次，其餘組合須與之相同 */
	let reference: Promise<string[]> | undefined;

	function loadReference()
	{
		return reference ??= loader.load(sources.file());
	}

	describe('load', () =>
	{
		for (const [name, source] of Object.entries(asyncSources))
		{
			it(`以 ${name} 載入與基準一致`, async (t: TestContext) =>
			{
				const rows = await loader.load(source());

				t.assert.ok(rows.length > 0, '載入非空');
				t.assert.deepEqual(rows, await loadReference());
			});
		}

		it('檔案載入的資料結構受快照守護', async (t: TestContext) =>
		{
			t.assert.snapshot(await loadReference());
		});
	});

	describe('loadSync', () =>
	{
		for (const [name, source] of Object.entries(sources))
		{
			it(`以 ${name} 載入與基準一致`, async (t: TestContext) =>
			{
				t.assert.deepEqual(loader.loadSync(source()), await loadReference());
			});
		}
	});

	describe('loadIterableSync', () =>
	{
		for (const [name, source] of Object.entries(sources))
		{
			it(`以 ${name} 逐列產出與基準一致`, async (t: TestContext) =>
			{
				t.assert.deepEqual([...loader.loadIterableSync(source())], await loadReference());
			});
		}
	});

	describe('loadIterableAsync', () =>
	{
		for (const [name, source] of Object.entries(asyncSources))
		{
			it(`以 ${name} 逐列產出與基準一致`, async (t: TestContext) =>
			{
				const rows: string[] = [];

				for await (const row of loader.loadIterableAsync(source()))
				{
					rows.push(row);
				}

				t.assert.deepEqual(rows, await loadReference());
			});
		}
	});

	describe('loadStream', () =>
	{
		/** 以完成回呼等待串流載入結束，回傳交付的值 */
		function loadStreamBy(source: ISourceFactory)
		{
			return new Promise<string[]>((resolvePromise, reject) =>
			{
				loader.loadStream(source(), {}, (err, data) =>
				{
					if (err)
					{
						reject(err);
						return;
					}

					resolvePromise(data);
				});
			});
		}

		/** 不提供回呼時，以 async 迭代逐列取值 */
		function iterateStreamBy(source: ISourceFactory)
		{
			return (async function ()
			{
				const rows: string[] = [];

				for await (const row of loader.loadStream(source()))
				{
					rows.push(row);
				}

				return rows;
			})();
		}

		for (const [name, source] of Object.entries(asyncSources))
		{
			it(`以 ${name} 於完成回呼交付與基準一致的值`, async (t: TestContext) =>
			{
				t.assert.deepEqual(await loadStreamBy(source), await loadReference());
			});

			it(`以 ${name} 不提供回呼時可 for await 逐列取值`, async (t: TestContext) =>
			{
				t.assert.deepEqual(await iterateStreamBy(source), await loadReference());
			});

			it(`以 ${name} 提供回呼時可 for await 逐列取值`, async (t: TestContext) =>
			{
				const rows: string[] = [];

				for await (const row of loader.loadStream(source(), {}, () => undefined))
				{
					rows.push(row);
				}

				t.assert.deepEqual(rows, await loadReference());
				t.assert.snapshot(rows);
			});
		}
	});

	describe('loadStreamSync', () =>
	{
		/** 以完成回呼等待串流載入結束，回傳交付的值 */
		function loadStreamSyncBy(source: ISyncSourceFactory)
		{
			return new Promise<string[]>((resolvePromise, reject) =>
			{
				loader.loadStreamSync(source(), {}, (err, data) =>
				{
					if (err)
					{
						reject(err);
						return;
					}

					resolvePromise(data);
				});
			});
		}

		for (const [name, source] of Object.entries(sources))
		{
			it(`以 ${name} 建立即交付與基準一致的值`, async (t: TestContext) =>
			{
				t.assert.deepEqual(loader.loadStreamSync(source()).value, await loadReference());
			});

			it(`以 ${name} 不提供回呼時可 for...of 逐列取值`, async (t: TestContext) =>
			{
				t.assert.deepEqual([...loader.loadStreamSync(source())], await loadReference());
			});

			it(`以 ${name} 提供回呼時可 for...of 逐列取值`, async (t: TestContext) =>
			{
				const rows = [...loader.loadStreamSync(source(), {}, () => undefined)];

				t.assert.deepEqual(rows, await loadReference());
				t.assert.snapshot(rows);
			});

			it(`以 ${name} 於完成回呼交付與基準一致的值`, async (t: TestContext) =>
			{
				t.assert.deepEqual(await loadStreamSyncBy(source), await loadReference());
			});
		}
	});

});
