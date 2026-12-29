//@noUnusedParameters:false

import { once } from 'events';
import { PassThrough } from 'stream';
import { basename, extname } from 'path';
import { describe, it, type TestContext } from 'node:test';
import { byLine, pipeStreamLine, createStreamLine, ReadableFromSource, type IOptions } from '../line';
import createLoadStream, { createLoadStreamBy } from '../stream';
import { createStreamLineSync } from '../sync';

/** 讓已寫入的資料排入逐行串流並完成回呼 */
function flush()
{
	return new Promise<void>((resolve) =>
	{
		setImmediate(resolve);
	});
}

describe(basename(__filename, extname(__filename)), () =>
{
	it('範例：直接對 line 讀取器寫入，未呼叫 end() 前持續輸出且不自行結束', async (t: TestContext) =>
	{
		const hub = byLine(line => line.trim());

		const received: string[] = [];
		let endFired = false;

		hub.on('data', line => received.push(line));
		hub.on('end', () =>
		{
			endFired = true;
		});

		/** 模擬外部持續寫入；期間不呼叫 hub.end() */
		let n = 0;
		const timer = setInterval(() => hub.write(`ping ${++n}\n`), 5);

		await new Promise(resolve => setTimeout(resolve, 60));
		clearInterval(timer);

		t.assert.ok(received.length >= 2, '未結束前持續收到逐列資料');
		t.assert.strictEqual(endFired, false, '未呼叫 end() 不會自行結束');

		const ended = once(hub, 'end');
		hub.end();
		await ended;

		t.assert.strictEqual(endFired, true, '呼叫 end() 後正常結束');
	});

	it('範例：以持續寫入的來源驅動 line 讀取器', async (t: TestContext) =>
	{
		const source = new PassThrough();
		const lines = pipeStreamLine(source, line => line.trim());

		const received: string[] = [];
		let endFired = false;

		lines.on('data', line => received.push(line));
		lines.on('end', () =>
		{
			endFired = true;
		});

		source.write('alpha\n');
		source.write('beta\n');
		await flush();

		t.assert.deepStrictEqual(received, ['alpha', 'beta'], '逐列輸出已切分的內容');
		t.assert.strictEqual(endFired, false, '來源未結束前逐行串流不結束');

		const ended = once(lines, 'end');
		source.end();
		await ended;

		t.assert.strictEqual(endFired, true, '來源結束後逐行串流才結束');
	});

	it('範例：value 於寫入期間即時累積，完成回呼於收尾時觸發', async (t: TestContext) =>
	{
		const source = new PassThrough();

		let callbackValue: string[] | undefined;
		const stream = createLoadStream<string[]>(source, {
			callback(err, data)
			{
				callbackValue = data;
			},
		});

		source.write('alpha\n');
		source.write('beta\n');
		await flush();

		t.assert.deepStrictEqual(stream.value, ['alpha', 'beta'], '未結束前 value 已可讀取');
		t.assert.strictEqual(callbackValue, undefined, '未結束前完成回呼不觸發');

		const closed = once(stream, 'close');
		source.end();
		await closed;

		t.assert.deepStrictEqual(callbackValue, ['alpha', 'beta'], '收尾時以完整資料觸發完成回呼');
	});

	it('範例：以 for await 逐列接收，來源結束後迭代才結束', async (t: TestContext) =>
	{
		const source = new PassThrough();

		const received: string[] = [];
		const iterate = (async function ()
		{
			for await (const line of createLoadStream<string[]>(source))
			{
				received.push(line);
			}
		})();

		source.write('alpha\n');
		source.write('beta\n');
		await flush();

		t.assert.deepStrictEqual(received, ['alpha', 'beta'], '迭代期間逐列即時交付');

		source.end();
		await iterate;

		t.assert.deepStrictEqual(received, ['alpha', 'beta'], '來源結束後迭代隨之結束');
	});

	describe('createLoadStreamBy：注入行串流工廠', () =>
	{
		it('範例：注入 async 工廠，長駐來源的 value 持續累積、完成回呼於收尾', async (t: TestContext) =>
		{
			const source = new PassThrough();

			let callbackValue: string[] | undefined;
			const stream = createLoadStreamBy<string[], PassThrough>(source, {
				mapper: line => line.trim(),
				callback(err, data)
				{
					callbackValue = data;
				},
			}, createStreamLine);

			/** 模擬外部持續寫入；期間不呼叫 source.end() */
			let n = 0;
			const timer = setInterval(() => source.write(`ping ${++n}\n`), 5);

			await new Promise(resolve => setTimeout(resolve, 40));
			clearInterval(timer);

			t.assert.ok((stream.value || []).length >= 2, '未結束前 value 持續累積');
			t.assert.strictEqual(callbackValue, undefined, '未結束前完成回呼不觸發');

			const closed = once(stream, 'close');
			source.end();
			await closed;

			t.assert.deepStrictEqual(callbackValue, stream.value, '完成回呼交付與 value 相同的資料');
		});

		it('範例：注入自訂工廠，替換逐列處理管線', async (t: TestContext) =>
		{
			const source = new PassThrough();

			/** 自訂工廠：在既有的逐列轉換之前加上行號前綴 */
			function createLineNumberedStream(file: PassThrough, fn?: (data: string) => any, options?: IOptions)
			{
				let n = 0;

				return pipeStreamLine(file, line => `${++n}. ${fn ? fn(line) : line}`, options);
			}

			const stream = createLoadStreamBy<string[], PassThrough>(source, {}, createLineNumberedStream);

			source.write('alpha\n');
			source.write('beta\n');
			await flush();

			t.assert.deepStrictEqual(stream.value, ['1. alpha', '2. beta'], '輸出行為由注入的工廠決定');
		});

		it('範例：注入 sync 工廠，長駐來源於建立當下即被拒絕', (t: TestContext) =>
		{
			t.assert.throws(() =>
			{
				// @ts-expect-error sync 工廠僅接受可同步驅動的入參 ILineInputSync
				createLoadStreamBy(new PassThrough(), {}, createStreamLineSync);
			}, {
				message: /s\.pipeFrom\.run\(\) is not a function/,
			});
		});

		it('範例：sync 工廠建立後需另行驅動，createLoadStreamSync 即為其公開包裝', (t: TestContext) =>
		{
			const stream = createLoadStreamBy(new ReadableFromSource(['alpha', 'beta']), {}, createStreamLineSync);

			t.assert.strictEqual(stream.value, undefined, '建立不等於載入：未驅動前無資料');

			/** 同步路徑的驅動入口；createLoadStreamSync 內部即以 finishLoadStreamSync 呼叫它 */
			(stream.pipeFrom as any).run();

			t.assert.deepStrictEqual(stream.value, ['alpha', 'beta'], '驅動後同步取得完整資料');
		});
	});

});
