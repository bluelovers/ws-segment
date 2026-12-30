import { ILoadDictFileRow2 } from '@novel-segment/util-compare';
import { ArrayTwoOrMore } from '@novel-segment/types';
/**
 * 字典同義詞行資料類型
 *
 * 繼承自 ILoadDictFileRow2，專門用於處理同義詞字典資料。
 * 資料陣列至少包含兩個字串元素（主詞與同義詞）。
 */
export type IHandleDictSynonym = ILoadDictFileRow2<ArrayTwoOrMore<string>>;
/**
 * 排序同義詞行
 *
 * 將原始同義詞字典行陣列解析、過濾並排序為結構化的同義詞資料。
 * 每行格式為：主詞,同義詞1,同義詞2,...
 *
 * @param {string[]} lines - 原始同義詞字典行字串陣列
 * @param {string} [file] - 來源檔案路徑（選填）
 * @returns {IHandleDictSynonym[]} 排序後的同義詞資料陣列
 */
export declare function sortLines(lines: string[], file?: string): IHandleDictSynonym[];
/**
 * 載入並排序同義詞字典檔案
 *
 * 非同步載入同義詞字典檔案，並將其內容排序為結構化的同義詞資料。
 *
 * @param {string} file - 同義詞字典檔案路徑
 * @returns {Promise<IHandleDictSynonym[]>} 排序後的同義詞資料陣列 Promise
 */
export declare function loadFile(file: string): import("bluebird")<IHandleDictSynonym[]>;
/**
 * 排序同義詞列表
 *
 * 根據 CJK 字元順序及原始索引位置對同義詞資料進行排序。
 * 排序規則：
 * 1. 標籤註解行（COMMENT_TAG）優先處理，@ 開頭的標籤排在前面
 * 2. 一般註解行（COMMENT）依原始索引順序排列
 * 3. 基礎行（BASE）依 CJK 字元順序排序，相同時依原始索引排序
 *
 * @template T - 行資料類型，繼承自 ILoadDictFileRow2
 * @param {T[]} ls - 待排序的列表
 * @returns {T[]} 排序後的列表
 */
export declare function SortList<T extends ILoadDictFileRow2<any> = ILoadDictFileRow2>(ls: T[]): T[];
export default sortLines;
