/// <reference types="node" />
import { describe, test, type TestContext } from 'node:test';
import printPrettyDiffDefault, { diff_log, printPrettyDiff } from '../src/index';
import { chalkByConsole, console } from 'debug-color2';

console.enabledColor = true;
console.chalkOptions = {
	enabled: true,
	level: 2,
};

/** Strips ANSI color codes so assertions can compare visible text only. */
const ANSI_PATTERN = /\u001b\[[0-9;]*m/g;

describe('printPrettyDiff', () =>
{
	test('reports no change for identical input', (t: TestContext) =>
	{
		const result = printPrettyDiff('hello', 'hello');

		t.assert.strictEqual(result.changed, false);
		t.assert.strictEqual(result.text_old, result.text_new);
		t.assert.snapshot(result);
	});

	test('reports change for different input', (t: TestContext) =>
	{
		const result = printPrettyDiff('hello', 'world');

		t.assert.strictEqual(result.changed, true);
		t.assert.notStrictEqual(result.text_old, result.text_new);
		t.assert.snapshot(result);
	});

	test('normalizes differing line endings before comparison', (t: TestContext) =>
	{
		const result = printPrettyDiff('a\r\nb', 'a\nb');

		t.assert.strictEqual(result.changed, false);
		t.assert.strictEqual(result.text_old, result.text_new);
	});

	test('accepts array input', (t: TestContext) =>
	{
		const same = printPrettyDiff(['foo', 'bar'], ['foo', 'bar']);
		t.assert.strictEqual(same.changed, false);

		const diff = printPrettyDiff(['foo', 'bar'], ['foo', 'baz']);
		t.assert.strictEqual(diff.changed, true);
	});

	test('derives text_new2 via simplified-to-traditional conversion', (t: TestContext) =>
	{
		const result = printPrettyDiff('汉字', '汉字');

		t.assert.notStrictEqual(result.text_new2, result.text_new);
		t.assert.match(result.text_new2, /漢字/);
		t.assert.snapshot(result);
	});

	test('default export points to printPrettyDiff', (t: TestContext) =>
	{
		t.assert.strictEqual(printPrettyDiffDefault, printPrettyDiff);
	});
});

describe('diff_log', () =>
{
	test('returns the source text unchanged when both sides match', (t: TestContext) =>
	{
		const out = diff_log('same text', 'same text');

		t.assert.strictEqual(out.replace(ANSI_PATTERN, ''), 'same text');
		t.assert.snapshot(out);
	});

	test('keeps both removed and added segments when text differs', (t: TestContext) =>
	{
		const out = diff_log('abc', 'abd');
		const stripped = out.replace(ANSI_PATTERN, '');

		t.assert.ok(stripped.includes('ab'), 'unchanged segment kept');
		t.assert.ok(stripped.includes('c'), 'removed segment kept');
		t.assert.ok(stripped.includes('d'), 'added segment kept');
		t.assert.snapshot(out);
	});
});
