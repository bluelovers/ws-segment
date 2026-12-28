//@noUnusedParameters:false

import { basename, extname, resolve } from 'path';
import { describe, it, type TestContext } from 'node:test';
import { LoaderClass } from '../index';
import { __TEST_FIXTURES } from './__root';

const file = resolve(__TEST_FIXTURES, 'slot-log.txt');

const loader = createLoader();

/** 建立預設載入器：各載入方法共用同一設定，結果方能互相比對 */
function createLoader()
{
	return LoaderClass.create<string[], string>();
}

/** 基準資料：以非同步載入取得，其餘載入方法須與之相同 */
function loadReference()
{
	return loader.load(file);
}

describe('loader: file', async () =>
{
	const expected = await loadReference();

	it('load 載入非空資料', async (t: TestContext) =>
	{
		const rows = expected;

		t.assert.ok(rows.length > 0, '載入非空');
		t.assert.snapshot(rows);
	});

	it('loadSync 與基準一致', async (t: TestContext) =>
	{
		t.assert.deepEqual(loader.loadSync(file), expected);
	});

	it('loadIterableSync 逐列產出與基準一致', async (t: TestContext) =>
	{
		const rows = [...loader.loadIterableSync(file)];

		t.assert.deepEqual(rows, expected);
	});

	it('loadIterableAsync 逐列產出與基準一致', async (t: TestContext) =>
	{
		const rows: string[] = [];

		for await (const row of loader.loadIterableAsync(file))
		{
			rows.push(row);
		}

		t.assert.deepEqual(rows, expected);
	});

	it('loadStream 於完成回呼交付與基準一致的值', async (t: TestContext) =>
	{
		const value = await new Promise<string[]>((resolvePromise, reject) =>
		{
			loader.loadStream(file, {}, (err, data) =>
			{
				if (err)
				{
					reject(err);
					return;
				}

				resolvePromise(data);
			});
		});

		t.assert.deepEqual(value, expected);
	});

	it('loadStreamSync 建立即交付已載入的值', async (t: TestContext) =>
	{
		const stream = loader.loadStreamSync(file);

		t.assert.deepEqual(stream.value, expected);
	});

});
