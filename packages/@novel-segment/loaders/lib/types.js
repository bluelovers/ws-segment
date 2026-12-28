"use strict";
/**
 * 提供載入器模組工廠所需的模組型別與子類型判斷。
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.isDefined = isDefined;
exports.isUndefined = isUndefined;
/**
 * 檢查值是否已定義（非 null 且非 undefined）
 *
 * @template T - 值的類型
 * @param {T} value - 要檢查的值
 * @returns {boolean} 若值已定義則返回 true
 */
function isDefined(value) {
    return value !== undefined && value !== null;
}
/**
 * 檢查值是否未定義（為 null 或 undefined）
 *
 * @template T - 值的類型
 * @param {T} value - 要檢查的值
 * @returns {boolean} 若值未定義則返回 true
 */
function isUndefined(value) {
    return value === null || value === void 0;
}
//# sourceMappingURL=types.js.map