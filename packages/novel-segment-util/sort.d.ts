/**
 * 排序比較結果列舉：UP（提前）、DOWN（延後）、KEEP（維持）
 */
export declare const enum EnumSortCompareOrder {
    KEEP = 0,
    DOWN = 1,
    UP = -1
}
/**
 * @private
 */
export declare let _zhDictCompareTable: string[][];
export declare let _zhDictCompareTable_chars: string[];
export declare const RE_ZH: RegExp;
/**
 * 字串排序比較函數型別
 *
 * 回傳負數（a 排前）、0（相等）或正數（b 排前）的標準比較結果。
 */
export interface IFnCompare {
    (a: string, b: string): number;
}
/**
 * 包裝排序比較函數
 */
export declare function zhDictCompareNew(failback?: IFnCompare): IFnCompare;
export declare function zhDictCompareNew(options?: {
    failback?: IFnCompare;
    fallback?: IFnCompare;
}): IFnCompare;
/**
 * 排序字典專用的比較函數
 */
export declare const zhDictCompare: IFnCompare;
declare const _default: typeof import("./sort");
export default _default;
