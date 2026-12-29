//@noUnusedParameters:false

import { once } from 'events';
import { PassThrough } from 'stream';
import { basename, extname } from 'path';
import { describe, it, type TestContext } from 'node:test';
import { byLine, pipeStreamLine } from '../line';
import createLoadStream from '../stream';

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

});
