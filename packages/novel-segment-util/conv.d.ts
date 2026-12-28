/**
 * Created by user on 2019/3/20.
 */
/**
 * 取得詞語的 CJK 標準化識別 ID
 *
 * 以 slugify 轉為半形小寫形式，用於字典排序與分組比對。
 *
 * @param w - 要標準化的詞語
 * @param USE_CJK_MODE - CJK 模式常數（目前未使用）
 * @returns 標準化後的識別 ID
 */
export declare function getCjkName(w: string, USE_CJK_MODE?: number): string;
export default getCjkName;
