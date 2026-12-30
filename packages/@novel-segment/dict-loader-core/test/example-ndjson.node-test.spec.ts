//@noUnusedParameters:false

import { Readable, Transform } from 'stream';
import { basename, extname, resolve } from 'path';
import { describe, it, type TestContext } from 'node:test';
import readNDJSONStream from 'ndjson-readablestream';
import { LoaderClass } from '../index';
import { __TEST_FIXTURES } from './__root';

describe(basename(__filename, extname(__filename)), () =>
{
	const file = resolve(__TEST_FIXTURES, 'slot-log.txt');

	const loader = LoaderClass.create<string[], string>();

	/**
	 * 字串列轉為位元組
	 *
	 * NDJSON 的 web 解讀以位元組為單位，而逐行串流交付的是字串列。
	 */
	function toByteStream(source: unknown)
	{
		return (source as Readable).pipe(new Transform({
			transform(chunk, _enc, callback)
			{
				callback(null, Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
			},
		}));
	}

	/**
	 * 承接 Node 串流為 web 來源
	 *
	 * Node 與全域的 ReadableStream 型別定義不相容，於此邊界轉為全域型別。
	 */
	function toWebStream(nodeStream: unknown)
	{
		return Readable.toWeb(nodeStream as Readable) as unknown as ReadableStream;
	}

	it('範例：串接為 ndjson-readablestream，逐列解析回物件', async (t: TestContext) =>
	{
		/** 逐列序列化為 JSON 並補上換行，使串流內容符合 NDJSON 格式 */
		const stream = loader.loadStream(file, {
			mapper(line)
			{
				return `${JSON.stringify({ line })}\n`;
			},
		});

		const objects: { line: string }[] = [];

		for await (const obj of readNDJSONStream<{ line: string }>(toWebStream(toByteStream(stream))))
		{
			objects.push(obj);
		}

		const expected = await loader.load(file);

		t.assert.strictEqual(objects.length, expected.length, '逐列交付數量一致');
		t.assert.deepStrictEqual(objects.map(obj => obj.line), expected, '還原為原始行內容');
	});

	it('範例：從 ndjson-readablestream 串接，解析結果作為載入來源', async (t: TestContext) =>
	{
		const expected = await loader.load(file);

		/** 以原始行內容建立 NDJSON 位元組來源，結尾補上換行 */
		const ndjson = `${expected.map(line => JSON.stringify({ line })).join('\n')}\n`;
		const source = toWebStream(Readable.from([Buffer.from(ndjson)]));

		/** 解析出的物件重新序列化為列，交由載入器逐列處理 */
		async function* lines()
		{
			for await (const obj of readNDJSONStream<{ line: string }>(source))
			{
				yield JSON.stringify(obj);
			}
		}

		const rows = await loader.load(lines());

		t.assert.strictEqual(rows.length, expected.length, '逐列交付數量一致');
		t.assert.deepStrictEqual(rows.map(row => (JSON.parse(row) as { line: string }).line), expected, '逐列解析後還原原始行內容');
	});

});
