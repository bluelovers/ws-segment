/// <reference types="node" />
import { test } from 'node:test';
import { zhDictCompare } from '../sort';

test(`zhDictCompare`, (t: test.TestContext) =>
{

	let actual = ['10', '1'].sort(zhDictCompare);;
	let expected;

	t.assert.deepStrictEqual(actual, ['1', '10']);
	//expect(actual).toBeInstanceOf(Date);
	t.assert.snapshot(actual);

});

