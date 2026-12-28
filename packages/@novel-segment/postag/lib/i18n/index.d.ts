/**
 * 國際化模組 (i18n Module)
 *
 * 提供詞性標記的多語言名稱轉換功能，
 * 支援英文、簡體中文、繁體中文三種語言。
 *
 * @module @novel-segment/postag
 */
import POSTAG from '../postag/ids';
/**
 * 將詞性標記代碼轉換為英文名稱的轉換器
 */
export declare const enName: (p: POSTAG | import("../keys").IPOSTAG_KEYS | number) => string;
/**
 * 將詞性標記代碼轉換為簡體中文名稱的轉換器
 */
export declare const chsName: (p: POSTAG | import("../keys").IPOSTAG_KEYS | number) => string;
/**
 * 將詞性標記代碼轉換為繁體中文名稱的轉換器
 */
export declare const zhName: (p: POSTAG | import("../keys").IPOSTAG_KEYS | number) => string;
