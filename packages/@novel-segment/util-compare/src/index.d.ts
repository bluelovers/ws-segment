import BluebirdPromise from 'bluebird';
import { IDict } from '@novel-segment/loader-line';
/**
 * CJK (中日韓) 模式常數
 *
 * 用於指定 CJK 字元處理模式，數值 2 代表使用進階模式。
 */
export declare const USE_CJK_MODE: 2;
/**
 * 行類型列舉
 *
 * 用於識別字典檔案中每一行的類型，以便進行對應的處理。
 */
export declare const enum EnumLineType {
    /** 基礎行類型，代表正常的字典資料行 */
    BASE = 0,
    /** 註解行類型，以 // 開頭的行 */
    COMMENT = 1,
    /** 標籤註解行類型，包含特殊標籤如 @todo 或格式說明 */
    COMMENT_TAG = 2
}
/**
 * 擴展的字典檔案行資料介面
 *
 * 繼承自 ILoadDictFileRow，額外包含檔案來源、CJK ID 及行類型資訊。
 */
export type ILoadDictFileRow2<D extends any = [string, number, number, ...any[]]> = ILoadDictFileRow<D> & {
    /** 來源檔案路徑 */
    file: string;
    /** CJK 字元的標準化識別 ID */
    cjk_id: string;
    /** 行類型，用於分類處理 */
    line_type: EnumLineType;
};
/**
 * 字典檔案行資料介面
 *
 * 定義字典檔案中每一行的標準資料結構，包含解析後的資料、原始行內容及索引位置。
 */
export interface ILoadDictFileRow<D = [string, number, number, ...any[]]> {
    /** 解析後的資料陣列 */
    data: D;
    /** 原始行字串 */
    line: string;
    /** 在檔案中的行索引 */
    index: number;
}
/**
 * 解包行資料類型
 *
 * 從 ILoadDictFileRow 類型中提取 data 屬性的類型。
 */
export type IUnpackRowData<T extends ILoadDictFileRow<any>> = T extends {
    data: infer D;
} ? D : never;
/**
 * 解析函式類型
 *
 * 定義將原始行字串解析為結構化資料的函式簽名。
 */
export type IParseFn<D = any> = (line: string) => D;
/**
 * 處理字典行的選項介面
 *
 * 包含解析函式等處理字典行所需的配置選項。
 */
export interface IOptionsHandleDictLines<D = any> {
    /** 用於解析每一行的函式 */
    parseFn: IParseFn<D>;
}
/**
 * 部分處理字典行的選項介面
 *
 * 所有屬性皆為選填的處理選項介面。
 */
export interface IOptionsHandleDictLinesPartial<D = any> extends Partial<IOptionsHandleDictLines<D>> {
}
/**
 * 處理字典行的回呼函式類型
 *
 * 定義用於過濾或處理每一行資料的回呼函式簽名。
 */
export type IFnHandleDictLines<T = ILoadDictFileRow> = (list: T[], cur: T) => boolean;
/**
 * 將字典行列表轉換為字串陣列
 *
 * 從行資料中提取原始行字串，並可選擇是否進行唯一化處理。
 *
 * @template T - 行資料類型，繼承自 ILoadDictFileRow
 * @param {T[]} list - 要處理的行資料陣列
 * @param {object} [options] - 選項物件
 * @param {boolean} [options.disableUnique] - 是否停用唯一化處理
 * @returns {string[]} 行字串陣列
 */
export declare function stringifyHandleDictLinesList<T extends ILoadDictFileRow<any> = ILoadDictFileRow>(list: T[], options?: {
    disableUnique?: boolean;
}): string[];
/**
 * 處理字典行資料
 *
 * 將原始字典行資料解析為結構化格式，並可透過回呼函式進行過濾處理。
 *
 * @template T - 行資料類型，繼承自 ILoadDictFileRow
 * @param {IDict} lines - 字典行資料物件
 * @param {IFnHandleDictLines<T>} fn - 處理每一行的回呼函式，返回 true 保留該行
 * @param {IOptionsHandleDictLines<IUnpackRowData<T>>} options - 處理選項，包含解析函式
 * @returns {T[]} 處理後的行資料陣列
 */
export declare function handleDictLines<T extends ILoadDictFileRow<any> = ILoadDictFileRow>(lines: IDict, fn: IFnHandleDictLines<T>, options: IOptionsHandleDictLines<IUnpackRowData<T>>): T[];
/**
 * 載入字典檔案
 *
 * 非同步載入字典檔案並解析為結構化的行資料陣列。
 *
 * @template T - 行資料類型，繼承自 ILoadDictFileRow
 * @param {string} file - 字典檔案路徑
 * @param {IFnHandleDictLines<T>} [fn] - 處理每一行的回呼函式
 * @param {IOptionsHandleDictLinesPartial<IUnpackRowData<T>>} [options] - 處理選項
 * @returns {BluebirdPromise<T[]>} 解析後的行資料陣列 Promise
 */
export declare function loadDictFile<T extends ILoadDictFileRow<any> = ILoadDictFileRow>(file: string, fn?: IFnHandleDictLines<T>, options?: IOptionsHandleDictLinesPartial<IUnpackRowData<T>>): BluebirdPromise<T[]>;
/**
 * 檢查行類型
 *
 * 分析行字串以判斷其類型（基礎行、註解行或標籤註解行）。
 *
 * @param {string} line - 要檢查的行字串
 * @returns {EnumLineType} 行類型列舉值
 */
export declare function chkLineType(line: string): EnumLineType;
