//@noUnusedParameters:false

import { once } from 'events';
import { PassThrough } from 'stream';
import { basename, extname } from 'path';
import { describe, it, type TestContext } from 'node:test';
import { LRU } from '../lru';
import createLoadStream from '../stream';

describe(basename(__filename, extname(__filename)), () =>
{
	/** 範例設定：上限 10、緩衝 10 → 極限 20 */
	const options = { limit: 10, buffer: 10 };

	it('範例：上限 10、緩衝 10，達極限 20 時自動剪裁回 10', (t: TestContext) =>
	{
		const lru = new LRU<string, number>(options);

		for (let i = 1; i <= 19; i++)
		{
			lru.set(`k${i}`, i);
		}

		t.assert.strictEqual(lru.size, 19, '未達極限前不剪裁');

		lru.set('k20', 20);

		t.assert.strictEqual(lru.size, 10, '達極限 20 後剪裁回上限 10');
		t.assert.strictEqual(lru.get('k1'), undefined, '最久未使用的一端已被淘汰');
		t.assert.strictEqual(lru.get('k20'), 20, '最近寫入的項目保留');
	});

	it('範例：最久未使用先淘汰，讀取過的項目延後淘汰', (t: TestContext) =>
	{
		const lru = new LRU<string, number>(options);

		for (let i = 1; i <= 20; i++)
		{
			lru.set(`k${i}`, i);
		}

		for (let i = 21; i <= 29; i++)
		{
			lru.set(`k${i}`, i);
		}

		/** 讀取使 k11 成為最近使用，剪裁時應晚於未讀取者淘汰 */
		lru.get('k11');
		lru.set('k30', 30);

		t.assert.strictEqual(lru.size, 10, '剪裁後維持上限數量');
		t.assert.notStrictEqual(lru.get('k11'), undefined, '讀取過的項目延後淘汰');
		t.assert.strictEqual(lru.get('k12'), undefined, '未讀取者先被淘汰');
		t.assert.strictEqual(lru.get('k30'), 30, '最新項目保留');
	});

	it('範例：大量寫入後項目數仍有界，不會在記憶體塞滿', (t: TestContext) =>
	{
		const lru = new LRU<number, string>(options);

		let peak = 0;

		for (let i = 0; i < 10000; i++)
		{
			lru.set(i, `row ${i}`);
			peak = Math.max(peak, lru.size);
		}

		t.assert.ok(peak <= options.limit + options.buffer, `任何時刻都不超過極限 limit + buffer（實測峰值 ${peak}）`);
		t.assert.strictEqual(lru.size, 10, '穩定保留上限數量');
		t.assert.strictEqual(lru.get(9999), 'row 9999', '保留的是最近寫入的項目');
	});

	it('範例：自訂 ondata 攔截逐列資料（不經由 value 的另類做法）', async (t: TestContext) =>
	{
		const lru = new LRU<number, string>(options);
		const source = new PassThrough();

		let key = 0;
		const stream = createLoadStream<string[]>(source, {
			/** 逐列改寫入 LRU，取代預設的 value 累積 */
			ondata(row)
			{
				lru.set(key++, row);
			},
		});

		for (let i = 0; i < 100; i++)
		{
			source.write(`row ${i}\n`);
		}

		const closed = once(stream, 'close');
		source.end();
		await closed;

		t.assert.strictEqual(lru.size, 10, '僅保留上限數量');
		t.assert.strictEqual(lru.get(99), 'row 99', '保留的是最近寫入的列');
		t.assert.strictEqual((stream.value ?? []).length, 0, '未在 value 無界累積');
	});

	it('範例：value 以有界方式累積，長駐串流只保留最近的列', async (t: TestContext) =>
	{
		const source = new PassThrough();
		const stream = createLoadStream<string[]>(source, { valueRetention: options });

		for (let i = 0; i < 100; i++)
		{
			source.write(`row ${i}\n`);
		}

		const closed = once(stream, 'close');
		source.end();
		await closed;

		t.assert.ok(Array.isArray(stream.value), 'value 仍是陣列，既有機制未被取代');
		t.assert.strictEqual(stream.value?.length, 10, 'value 僅保留上限數量');
		t.assert.deepStrictEqual(stream.value, Array.from({ length: 10 }, (_, i) => `row ${90 + i}`), '保留最近寫入的 10 列');
	});

	it('範例：基本操作', (t: TestContext) =>
	{
		const lru = new LRU<string, number>(options);

		t.assert.strictEqual(lru.set('a', 1), lru, 'set 回傳自身以供串接');
		t.assert.strictEqual(lru.get('a'), 1);
		t.assert.strictEqual(lru.has('a'), true);
		t.assert.strictEqual(lru.has('b'), false);
		t.assert.strictEqual(lru.get('b'), undefined);
		t.assert.strictEqual(lru.delete('a'), true);
		t.assert.strictEqual(lru.size, 0);

		lru.set('c', 3);
		lru.clear();

		t.assert.strictEqual(lru.size, 0);
	});

});
