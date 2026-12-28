"use strict";
/**
 * 國際化模組 (i18n Module)
 *
 * 提供詞性標記的多語言名稱轉換功能，
 * 支援英文、簡體中文、繁體中文三種語言。
 *
 * @module @novel-segment/postag
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.zhName = exports.chsName = exports.enName = void 0;
const tslib_1 = require("tslib");
const keys_1 = tslib_1.__importDefault(require("../keys"));
const ids_1 = tslib_1.__importDefault(require("../postag/ids"));
const chs_1 = tslib_1.__importDefault(require("../postag/chs"));
const cht_1 = tslib_1.__importDefault(require("../postag/cht"));
const en_1 = tslib_1.__importDefault(require("../postag/en"));
const getPOSTagTranslator_1 = tslib_1.__importDefault(require("../util/getPOSTagTranslator"));
/**
 * 以小寫鍵值建立別名，使大小寫不同的寫法皆可查表
 */
keys_1.default.forEach(function (key) {
    var _a, _b, _c, _d;
    /** 取得鍵值的小寫形式 */
    let lc = key.toLowerCase();
    /**
     * 若小寫鍵值不存在則建立別名，避免覆寫既有定義
     */
    // @ts-ignore
    (_a = ids_1.default[lc]) !== null && _a !== void 0 ? _a : (ids_1.default[lc] = ids_1.default[key]);
    // @ts-ignore
    (_b = chs_1.default[lc]) !== null && _b !== void 0 ? _b : (chs_1.default[lc] = chs_1.default[key]);
    // @ts-ignore
    (_c = cht_1.default[lc]) !== null && _c !== void 0 ? _c : (cht_1.default[lc] = cht_1.default[key]);
    // @ts-ignore
    (_d = en_1.default[lc]) !== null && _d !== void 0 ? _d : (en_1.default[lc] = en_1.default[key]);
});
/**
 * 將詞性標記代碼轉換為英文名稱的轉換器
 */
exports.enName = (0, getPOSTagTranslator_1.default)(ids_1.default, en_1.default);
/**
 * 將詞性標記代碼轉換為簡體中文名稱的轉換器
 */
exports.chsName = (0, getPOSTagTranslator_1.default)(ids_1.default, chs_1.default);
/**
 * 將詞性標記代碼轉換為繁體中文名稱的轉換器
 */
exports.zhName = (0, getPOSTagTranslator_1.default)(ids_1.default, cht_1.default);
//# sourceMappingURL=index.js.map