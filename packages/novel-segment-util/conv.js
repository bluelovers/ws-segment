"use strict";
/**
 * Created by user on 2019/3/20.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCjkName = getCjkName;
const fullhalf_1 = require("@lazy-cjk/fullhalf");
const zh_slugify_1 = require("@lazy-cjk/zh-slugify");
/**
 * 取得詞語的 CJK 標準化識別 ID
 *
 * 以 slugify 轉為半形小寫形式，用於字典排序與分組比對。
 *
 * @param w - 要標準化的詞語
 * @param USE_CJK_MODE - CJK 模式常數（目前未使用）
 * @returns 標準化後的識別 ID
 */
function getCjkName(w, USE_CJK_MODE) {
    let cjk_id = (0, zh_slugify_1.slugify)(w, true);
    return (0, fullhalf_1.toHalfWidth)(cjk_id).toLocaleLowerCase();
}
exports.default = getCjkName;
//# sourceMappingURL=conv.js.map