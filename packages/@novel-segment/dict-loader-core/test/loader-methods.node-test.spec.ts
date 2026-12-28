//@noUnusedParameters:false

import { basename, extname, resolve } from 'path';
import { describe, it, type TestContext } from 'node:test';
import { LoaderClass } from '../index';
import { __TEST_FIXTURES } from './__root';
import { createLoadSources } from './lib/helpers/load-sources';

describe(basename(__filename, extname(__filename)), () =>
{
	const sources = createLoadSources(resolve(__TEST_FIXTURES, 'slot-log.txt'));

	/** 建立預設載入器：各載入方法共用同一設定，結果方能互相比對 */
	function createLoader()
	{
		return LoaderClass.create<string[], string>();
	}

	/** 基準資料：以檔案路徑非同步載入取得，其餘組合須與之相同 */
	function loadReference()
	{
		return createLoader().load(sources.file());
	}

	/** 以指定來源呼叫非同步載入，回傳載入結果 */
	function loadBy(source: ReturnType<typeof createLoadSources>[keyof ReturnType<typeof createLoadSources>])
	{
		return createLoader().load(source());
	}

	/** 以指定來源呼叫同步載入，回傳載入結果 */
	function loadSyncBy(source: ReturnType<typeof createLoadSources>[keyof ReturnType<typeof createLoadSources>])
	{
		return createLoader().loadSync(source());
	}

	describe('load', () =>
	{
		for (const [name, source] of Object.entries(sources))
		{
			it(`以 ${name} 載入與基準一致`, async (t: TestContext) =>
			{
				const rows = await loadBy(source);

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
				t.assert.deepEqual(loadSyncBy(source), await loadReference());
			});
		}
	});

	describe('loadIterableSync', () =>
	{
		for (const [name, source] of Object.entries(sources))
		{
			it(`以 ${name} 逐列產出與基準一致`, async (t: TestContext) =>
			{
				t.assert.deepEqual([...createLoader().loadIterableSync(source())], await loadReference());
			});
		}
	});

	describe('loadIterableAsync', () =>
	{
		for (const [name, source] of Object.entries(sources))
		{
			it(`以 ${name} 逐列產出與基準一致`, async (t: TestContext) =>
			{
				const rows: string[] = [];

				for await (const row of createLoader().loadIterableAsync(source()))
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
		function loadStreamBy(source: ReturnType<typeof createLoadSources>[keyof ReturnType<typeof createLoadSources>])
		{
			return new Promise<string[]>((resolvePromise, reject) =>
			{
				createLoader().loadStream(source(), {}, (err, data) =>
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
			it(`以 ${name} 於完成回呼交付與基準一致的值`, async (t: TestContext) =>
			{
				t.assert.deepEqual(await loadStreamBy(source), await loadReference());
			});
		}
	});

	describe('loadStreamSync', () =>
	{
		for (const [name, source] of Object.entries(sources))
		{
			it(`以 ${name} 建立即交付與基準一致的值`, async (t: TestContext) =>
			{
				t.assert.deepEqual(createLoader().loadStreamSync(source()).value, await loadReference());
			});
		}
	});

});
