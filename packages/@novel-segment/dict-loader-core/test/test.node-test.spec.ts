//@noUnusedParameters:false

import { readFileSync } from 'fs';
import { basename, extname, resolve } from 'path';
import { describe, it, type TestContext } from 'node:test';
import { ReadableFromSource } from '@novel-segment/stream-loader-core/line';
import { LoaderClass } from '../index';
import { __TEST_FIXTURES } from './__root';

type IGroup = {
	lines: string[],
};

/** 分析執行期狀態 (Runtime State)：記錄目前所屬群組，供續行判斷與併入 */
type IAnalyzeRuntime = {
	current?: IGroup,
};

describe('test.node-test.spec.ts', () =>
{
	const file = resolve(__TEST_FIXTURES, 'slot-log.txt');

	it('以選項建立支援續行的分析器', async (t: TestContext) =>
	{
		const selfs: unknown[] = [];
		const runtimes: IAnalyzeRuntime[] = [];

		const analyzer = LoaderClass.create<IGroup[], IGroup, IAnalyzeRuntime>({

			parseLine(line, oldFn, self, runtime)
			{
				selfs.push(self);
				runtimes.push(runtime);

				/** 續行行：併入目前群組並回傳 undefined，使該行不單獨成為一組 */
				if (/^\s/.test(line))
				{
					runtime.current.lines.push(line);
					return undefined;
				}

				/** 非續行：起始新群組並記錄為目前群組，供後續續行併入 */
				return runtime.current = { lines: [line] };
			},

		});

		const groups: IGroup[] = await analyzer.load(file);

		t.assert.equal(groups.length, 3);
		t.assert.deepEqual(groups.map(g => g.lines.length), [1, 5, 1]);

		/** hook 收到的 self 應為載入器實例，runtime 應為同一次載入的同一實例 */
		t.assert.ok(selfs.every(v => v === analyzer), 'self 為載入器實例');
		t.assert.equal(new Set(runtimes).size, 1, 'runtime 為同一實例');
		t.assert.equal(runtimes[0].current, groups[2], 'runtime.current 指向最後一組');

		t.assert.snapshot(groups);
	});

	it('sync 生成器逐列產出與載入結果一致', async (t: TestContext) =>
	{
		const loader = LoaderClass.create<string[], string>();

		const rows: string[] = [...loader.loadIterableSync(file)];

		t.assert.ok(rows.length > 0, '逐列產出非空');
		t.assert.deepEqual(rows, await loader.load(file));
	});

	it('async 生成器逐列產出與載入結果一致', async (t: TestContext) =>
	{
		const loader = LoaderClass.create<string[], string>();

		const rows: string[] = [];
		for await (const row of loader.loadIterableAsync(file))
		{
			rows.push(row);
		}

		t.assert.ok(rows.length > 0, '逐列產出非空');
		t.assert.deepEqual(rows, await loader.load(file));
	});

	it('sync 串流可直接以 for...of 逐列取值', async (t: TestContext) =>
	{
		const loader = LoaderClass.create<string[], string>();

		const rows: string[] = [];
		for (let row of loader.loadStreamSync(file))
		{
			rows.push(row);
		}

		t.assert.ok(rows.length > 0, '逐列產出非空');
		t.assert.deepEqual(rows, await loader.load(file));
	});

	it('create<string[][], string[]> 的 sync 串流逐列交付字串陣列', async (t: TestContext) =>
	{
		const loader = LoaderClass.create<string[][], string[]>({

			parseLine(input: string)
			{
				return input.split(/\s+/);
			},

		});

		/** 值型別為 string[][] 時，迭代列應推導為其元素型別 string[]（與 TRow 一致） */
		const rows: string[][] = [];
		for (let row of loader.loadStreamSync(file))
		{
			rows.push(row);
		}

		t.assert.ok(rows.length > 0, '逐列產出非空');
		t.assert.ok(rows.every(v => Array.isArray(v)), '每列皆為字串陣列');
		t.assert.deepEqual(rows, await loader.load(file));
	});

	/** 取得檔案各行，作為非檔案來源的迭代器素材 */
	function readLines()
	{
		const lines = readFileSync(file, 'utf8').split('\n');

		/** 來源以換行結尾時，split 會多出一個空字串尾元素 */
		if (lines[lines.length - 1] === '')
		{
			lines.pop();
		}

		return lines;
	}

	it('以字串內容 async 載入與檔案載入一致', async (t: TestContext) =>
	{
		const loader = LoaderClass.create<string[], string>();

		const rows = await loader.load(new ReadableFromSource(readFileSync(file, 'utf8')));

		t.assert.ok(rows.length > 0, '載入非空');
		t.assert.deepEqual(rows, await loader.load(file));
	});

	it('以行陣列 sync 載入與檔案載入一致', async (t: TestContext) =>
	{
		const loader = LoaderClass.create<string[], string>();

		const rows = loader.loadSync(new ReadableFromSource(readLines()));

		t.assert.ok(rows.length > 0, '載入非空');
		t.assert.deepEqual(rows, await loader.load(file));
	});

	it('以迭代器的 sync 串流可直接以 for...of 逐列取值', async (t: TestContext) =>
	{
		const loader = LoaderClass.create<string[], string>();

		const source = new ReadableFromSource((function* ()
		{
			yield* readLines();
		})());

		const rows: string[] = [];
		for (let row of loader.loadStreamSync(source))
		{
			rows.push(row);
		}

		t.assert.ok(rows.length > 0, '逐列產出非空');
		t.assert.deepEqual(rows, await loader.load(file));
	});

});
