"use strict";
/**
 * 將 package.json 的 version 同步寫入 ../version.js 的 VERSION 常數，
 * 使 version.js 於運行期無需讀取 package.json。
 */
import fs from 'fs';
import path from 'path';
import { __ROOT } from '../__root';

const pkg = JSON.parse(fs.readFileSync(path.join(__ROOT, 'package.json'), 'utf8'));
const versionPath = path.join(__ROOT, 'version.js');

const output = `"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const VERSION = "${pkg.version}";

exports.version = VERSION;
exports.default = VERSION;
`

fs.writeFileSync(versionPath, output);
console.log(`version.js -> ${pkg.version}`);
