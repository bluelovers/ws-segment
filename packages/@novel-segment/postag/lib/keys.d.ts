/**
 * 詞性標記鍵值模組 (POS Tag Keys Module)
 *
 * 提供詞性標記列舉的鍵值陣列與類型定義，
 * 用於取得所有詞性標記的名稱列表。
 *
 * @module @novel-segment/postag
 */
import POSTAG from './postag/ids';
import { IEnumKeyOf } from './types';
/**
 * 所有詞性標記名稱組成的字串陣列，可用於迭代所有詞性類型。
 */
export declare const POSTAG_KEYS: ("BAD" | "D_A" | "D_B" | "D_C" | "D_D" | "D_E" | "D_F" | "D_I" | "D_L" | "A_M" | "D_MQ" | "D_N" | "D_O" | "D_P" | "A_Q" | "D_R" | "D_S" | "D_T" | "D_U" | "D_V" | "D_W" | "D_X" | "D_Y" | "D_Z" | "A_NR" | "A_NS" | "A_NT" | "A_NX" | "A_NZ" | "D_ZH" | "D_K" | "URL" | "UNK")[];
/**
 * 詞性標記名稱的聯合類型，用於型別安全地引用詞性標記名稱。
 */
export type IPOSTAG_KEYS = IEnumKeyOf<typeof POSTAG>;
export default POSTAG_KEYS;
