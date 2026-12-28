"use strict";
/**
 * 載入器模組聚合器
 *
 * 統一匯出各種字典載入器，為 novel-segment 提供模組化的字典載入功能。
 *
 * 支援的載入器類型
 * - line: 行式字典載入器
 * - stopword: 停用詞 (Stopword) 字典載入器
 * - jieba: 結巴 (Jieba) 格式字典載入器
 * - opencc: OpenCC 轉換字典載入器
 * - segment: 斷詞 (Segment) 字典載入器
 *
 * @example
 * ```ts
 * import load from '@novel-segment/loaders';
 * import { requireDefault, requireModule } from '@novel-segment/loaders';
 *
 * // 載入斷詞字典
 * const dict = await load('segment')('path/to/dict.txt');
 *
 * // 使用模組載入行式字典
 * const lineModule = requireModule('line');
 * const lineDict = await lineModule.load('path/to/lines.txt');
 * ```
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireModule = exports.requireDefault = void 0;
const lib_1 = require("./lib");
Object.defineProperty(exports, "requireDefault", { enumerable: true, get: function () { return lib_1.requireDefault; } });
Object.defineProperty(exports, "requireModule", { enumerable: true, get: function () { return lib_1.requireModule; } });
exports.default = lib_1.requireDefault;
//# sourceMappingURL=index.js.map