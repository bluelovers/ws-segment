//@noUnusedParameters:false

import { createReadStream } from 'fs';
import { basename, extname, resolve } from 'path';
import { describe, it, type TestContext } from 'node:test';
import { ReadableFromSource } from '@novel-segment/stream-loader-core/line';
import { LoaderClass } from '../index';
import { __TEST_FIXTURES } from './__root';

describe(basename(__filename, extname(__filename)), () =>
{
	const file = resolve(__TEST_FIXTURES, 'slot-log.txt');

	/** 範例共用載入器：實例不含跨次載入的可重複狀態，得重複使用 */
	const loader = LoaderClass.create<string[], string>();

	/** 範例共用基準：以 async 載入取得，僅讀取一次 */
	let reference: Promise<string[]> | undefined;

	function loadReference()
	{
		return reference ??= loader.load(file);
	}

	it('範例：以檔案路徑載入字典', async (t: TestContext) =>
	{
		const rows = await loader.load(file);

		t.assert.ok(rows.length > 0, '載入非空');
		t.assert.ok(rows.every(row => typeof row === 'string'), '每列皆為字串');
	});

	it('範例：以 mapper 逐列轉換', async (t: TestContext) =>
	{
		const trimmed = LoaderClass.create<string[], string>({
			mapper(line)
			{
				return line.trim();
			},
		});

		const rows = await trimmed.load(file);

		t.assert.deepStrictEqual(rows, (await loadReference()).map(line => line.trim()), '轉換結果等同基準逐列 trim');
	});

	it('範例：以 filter 跳過指定行', async (t: TestContext) =>
	{
		const withoutTask = LoaderClass.create<string[], string>({
			filter(line)
			{
				return line.includes('processing task') ? undefined : line;
			},
		});

		const rows = await withoutTask.load(file);
		const expected = await loadReference();

		t.assert.strictEqual(rows.length, expected.length - 1, '僅少一行');
		t.assert.ok(rows.every(row => !row.includes('processing task')), '被過濾的行未產出');
	});

	it('範例：以 sync 生成器逐列處理', async (t: TestContext) =>
	{
		const rows = [...loader.loadIterableSync(file)];

		t.assert.deepStrictEqual(rows, await loadReference());
	});

	it('範例：以 async 生成器逐列處理', async (t: TestContext) =>
	{
		const rows: string[] = [];

		for await (const row of loader.loadIterableAsync(file))
		{
			rows.push(row);
		}

		t.assert.deepStrictEqual(rows, await loadReference());
	});

	it('範例：sync 串流建立即完成，以 for...of 取值', async (t: TestContext) =>
	{
		t.assert.deepStrictEqual([...loader.loadStreamSync(file)], await loadReference());
	});

	it('範例：async 串流以 for await 取值', async (t: TestContext) =>
	{
		const rows: string[] = [];

		for await (const row of loader.loadStream(file))
		{
			rows.push(row);
		}

		t.assert.deepStrictEqual(rows, await loadReference());
	});

	it('範例：async 串流以完成回呼取值', async (t: TestContext) =>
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

		t.assert.deepStrictEqual(value, await loadReference());
	});

	it('範例：以 AsyncGenerator 作為來源', async (t: TestContext) =>
	{
		const expected = await loadReference();

		async function* lines()
		{
			yield* expected;
		}

		t.assert.deepStrictEqual(await loader.load(lines()), expected);
	});

	it('範例：以可讀串流作為來源', async (t: TestContext) =>
	{
		t.assert.deepStrictEqual(await loader.load(createReadStream(file)), await loadReference());
	});

	it('範例：以行來源串流作為 sync 載入來源', async (t: TestContext) =>
	{
		const expected = await loadReference();

		t.assert.deepStrictEqual(loader.loadSync(new ReadableFromSource(expected)), expected);
	});

	it('範例：value 以有界方式累積，僅保留最近的列', async (t: TestContext) =>
	{
		const expected = await loadReference();

		const rows = await loader.load(file, { valueRetention: { limit: 3, buffer: 0 } });

		t.assert.deepStrictEqual(rows, expected.slice(-3), '僅保留最近 3 列');
	});

});
