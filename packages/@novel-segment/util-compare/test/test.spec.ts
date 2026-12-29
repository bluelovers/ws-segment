//@noUnusedParameters:false
/// <reference types="node" />

import { basename, extname } from 'path';
import { describe, test } from 'node:test';
import { chkLineType, EnumLineType } from '../src/index';

describe(basename(__filename, extname(__filename)), () =>
{

	test.skip(`dummy`, () => {});

	test(`chkLineType`, (t: test.TestContext) =>
	{

		t.assert.strictEqual(chkLineType(`// 格式: 正字或偏好字,錯字或同義字,...more`), EnumLineType.COMMENT_TAG);

		t.assert.strictEqual(chkLineType(`// @todo 只放單純轉換異體字 並且不需要考慮前後文`), EnumLineType.COMMENT_TAG);

	});

})
