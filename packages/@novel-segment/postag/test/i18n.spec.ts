/// <reference types="node" />
import { describe, test } from 'node:test';
import { chsName } from '../lib/i18n';

describe(`chsName`, () =>
{

	test(`0x00000008 | 0x00000010`, (t: test.TestContext) =>
	{

		let actual = chsName(0x00000008 | 0x00000010);

		t.assert.snapshot(actual);

	});

})
