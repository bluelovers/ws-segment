import { ILoadDictFileRow2 } from '@novel-segment/util-compare';
/**
 * 字典表格行資料類型
 *
 * 繼承自 ILoadDictFileRow2，用於處理字典表格資料。
 */
export type IHandleDictTable = ILoadDictFileRow2;
/**
 * 排序選項介面
 *
 * 提供排序過程中可選的回呼函式配置。
 */
export interface IOptions {
    /**
     * 忽略行的回呼函式
     *
     * 當某行被判定為應忽略（如註解行）時呼叫。
     *
     * @param {IHandleDictTable} cur - 當前被忽略的行資料
     * @returns {any} 任意返回值
     */
    cbIgnore?(cur: IHandleDictTable): any;
}
/**
 * 排序字典行
 *
 * 將原始字典行陣列解析、過濾並排序為結構化的字典表格資料。
 *
 * @param {string[]} lines - 原始字典行字串陣列
 * @param {string} [file] - 來源檔案路徑（選填）
 * @param {IOptions} [options] - 排序選項
 * @returns {IHandleDictTable[]} 排序後的字典表格資料陣列
 */
export declare function sortLines(lines: string[], file?: string, options?: IOptions): IHandleDictTable[];
/**
 * 載入並排序字典檔案
 *
 * 非同步載入字典檔案，並將其內容排序為結構化的字典表格資料。
 *
 * @param {string} file - 字典檔案路徑
 * @param {IOptions} [options] - 排序選項
 * @returns {Promise<IHandleDictTable[]>} 排序後的字典表格資料陣列 Promise
 */
export declare function loadFile(file: string, options?: IOptions): import("bluebird")<IHandleDictTable[]>;
/**
 * 排序字典表格列表
 *
 * 根據 CJK 字元順序及原始索引位置對字典表格資料進行排序。
 * 排序規則：
 * 1. 標籤註解行（COMMENT_TAG）依原始索引順序排列
 * 2. 一般註解行（COMMENT）依原始索引順序排列
 * 3. 基礎行（BASE）依 CJK 字元順序排序，相同時依原始索引排序
 *
 * @template T - 行資料類型，繼承自 ILoadDictFileRow2
 * @param {T[]} ls - 待排序的列表
 * @returns {T[]} 排序後的列表
 */
export declare function SortList<T extends ILoadDictFileRow2<any> = ILoadDictFileRow2>(ls: T[]): T[];
export default sortLines;
