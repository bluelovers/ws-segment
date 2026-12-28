/**
 * Created by user on 2020/5/11.
 */

import { async as globAsync } from 'fast-glob';
import { join } from "path";
import __root_ws from '../../__root_ws';
import { readFile } from 'fs-extra';
import crossSpawn from 'cross-spawn-extra'
import { del } from '../util/add-to-postpublish-task';
import Bluebird from 'bluebird'
import console from 'debug-color2/logger'
import { gitSubtreePush } from '../util/git-subtree-push';
import { enableDebug } from '@git-lazy/debug';

enableDebug();

console.enabledColor = true;

Bluebird
	.resolve(globAsync([
		'**/*',
	], {
		cwd: join(__root_ws, 'temp', 'subtree'),
		absolute: true,
	}))
	.map(file => readFile(file, 'utf8'))
	.mapSeries(async (module_name) =>
	{
		return gitSubtreePush(module_name)
	})
;
