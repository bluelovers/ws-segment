//@noUnusedParameters:false

import { basename, extname, resolve } from 'path';
import { describe, it, type TestContext } from 'node:test';
import createLoadStream from '../stream';
import createLoadStreamSync from '../sync';
import { wrapStreamToPromise } from '../line';

type ISeen = {
	line: string,
	self: unknown,
	runtime: Record<string, any>,
};

describe(basename(__filename, extname(__filename)), () =>
{
	const file = resolve(__dirname, './fixtures/lines.txt');

	it('mapper 接收 (line, self, runtime)', async (t: TestContext) =>
	{
		const seen: ISeen[] = [];

		const stream = createLoadStream<string[]>(file, {
			mapper(line, self, runtime)
			{
				seen.push({ line, self, runtime });
				return line;
			},
		});

		const loaded = await wrapStreamToPromise(stream);

		t.assert.deepEqual(loaded.value, ['alpha', 'beta', 'gamma']);
		t.assert.ok(seen.every(v => v.self === stream), 'self 為串流實例');
		t.assert.equal(new Set(seen.map(v => v.runtime)).size, 1, 'runtime 為同一實例');
		t.assert.equal((stream as any).pipeRuntime, seen[0].runtime, 'pipeRuntime 掛載同一 runtime');

		t.assert.snapshot(seen.map(v => v.line));
	});

	it('呼叫端可注入 runtime', async (t: TestContext) =>
	{
		const injected = { marker: 'injected' };
		let seen: Record<string, any>;

		const stream = createLoadStream<string[]>(file, {
			runtime: injected,
			mapper(line, self, runtime)
			{
				seen = runtime;
				return line;
			},
		});

		await wrapStreamToPromise(stream);

		t.assert.equal(seen, injected, 'mapper 收到注入的 runtime');
		t.assert.equal((stream as any).pipeRuntime, injected, 'pipeRuntime 為注入的實例');
	});

	it('sync 載入的 mapper 同樣接收 (line, self, runtime)', (t: TestContext) =>
	{
		const seen: ISeen[] = [];

		const stream = createLoadStreamSync<string[]>(file, {
			mapper(line, self, runtime)
			{
				seen.push({ line, self, runtime });
				return line;
			},
		});

		t.assert.deepEqual(stream.value, ['alpha', 'beta', 'gamma']);
		t.assert.ok(seen.every(v => v.self === stream), 'self 為串流實例');
		t.assert.equal(new Set(seen.map(v => v.runtime)).size, 1, 'runtime 為同一實例');
	});

});
