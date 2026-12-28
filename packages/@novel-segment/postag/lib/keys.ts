/**
 * 詞性標記鍵值模組 (POS Tag Keys Module)
 *
 * 提供詞性標記列舉的鍵值陣列與類型定義，
 * 用於取得所有詞性標記的名稱列表。
 *
 * @module @novel-segment/postag
 */

import POSTAG from './postag/ids';
import { $enum } from "ts-enum-util";
import { IEnumKeyOf, IEnumLike } from './types';

/**
 * 所有詞性標記名稱組成的字串陣列，可用於迭代所有詞性類型。
 */
export const POSTAG_KEYS = $enum(POSTAG).getKeys();

/**
 * 詞性標記名稱的聯合類型，用於型別安全地引用詞性標記名稱。
 */
export type IPOSTAG_KEYS = IEnumKeyOf<typeof POSTAG>;

export default POSTAG_KEYS;
