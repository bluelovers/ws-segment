import type Segment2 from 'novel-segment/lib';
import Bluebird from 'bluebird';
import Cacache from './lib/cache';
import { enableDebug } from './lib/util';
import { IOptionsSegment } from 'novel-segment/lib/segment/types';
import { ITSResolvable } from 'ts-type';
/**
 * 分詞結果序列化函數
 *
 * 將分詞後的資料結構轉換為文字。
 *
 * @constant
 */
declare const stringify: typeof import("novel-segment/lib/segment/core").SegmentCore.stringify;
/**
 * 啟用除錯模式
 *
 * @see {@link enableDebug}
 */
export { enableDebug, stringify };
/**
 * CLI 分詞選項介面
 *
 * 定義命令列工具的所有可用選項。
 */
export interface ISegmentCLIOptions {
    /**
     * 格式化分行符號
     *
     * 可設定為特定換行符號（如 '\n'、'\r\n'）或啟用自動偵測。
     */
    crlf?: string | boolean;
    /**
     * 是否使用全域快取
     *
     * 全域快取會使用 NPM 快取目錄，跨專案共享。
     */
    useGlobalCache?: boolean;
    /**
     * 是否停用快取
     *
     * 停用快取會強制每次都重新載入字典，適合開發調試。
     */
    disableCache?: boolean;
    /**
     * 是否停用警告訊息
     *
     * 啟用後不會顯示檔案編碼等警告資訊。
     */
    disableWarn?: boolean;
    /**
     * 快取有效時間（毫秒）
     *
     * 設定快取資料的有效期，預設為 1 小時。
     */
    ttl?: number;
    /**
     * 是否轉換為繁體中文
     *
     * 將分詞結果從簡體中文轉換為繁體中文。
     */
    convertToZhTw?: boolean;
    /**
     * 分詞器選項
     *
     * 傳遞給 novel-segment 的選項物件。
     */
    optionsSegment?: IOptionsSegment;
    /**
     * 自訂快取資料庫鍵名
     *
     * 用於區分不同用途的快取資料。
     */
    USER_DB_KEY?: string;
    /**
     * 自訂快取資訊鍵名
     */
    USER_DB_KEY_INFO?: string;
}
/**
 * 核心文字分詞函數
 *
 * 執行實際的分詞處理，將文字分割為詞語陣列。
 *
 * @param segment - 分詞器實例
 * @param text - 待分詞的文字
 * @param options - 選項物件
 * @returns 分詞結果
 */
export declare function textSegmentCore(segment: ITSResolvable<Segment2>, text: string, options?: ISegmentCLIOptions): Bluebird<Segment2.IWord[]>;
/**
 * 文字分詞函數
 *
 * 取得分詞器並對文字進行分詞處理的便捷函數。
 *
 * @param text - 待分詞的文字
 * @param options - 選項物件
 * @returns 分詞結果
 */
export declare function textSegment(text: string, options?: ISegmentCLIOptions): Bluebird<Segment2.IWord[]>;
/**
 * 核心檔案分詞函數
 *
 * 讀取檔案並對其內容進行分詞處理。
 *
 * @param segment - 分詞器實例
 * @param file - 檔案路徑
 * @param options - 選項物件
 * @returns 分詞結果
 */
export declare function fileSegmentCore(segment: ITSResolvable<Segment2>, file: string, options?: ISegmentCLIOptions): Bluebird<Segment2.IWord[]>;
/**
 * 檔案分詞函數
 *
 * 取得分詞器並對檔案內容進行分詞處理的便捷函數。
 *
 * @param file - 檔案路徑
 * @param options - 選項物件
 * @returns 分詞結果
 */
export declare function fileSegment(file: string, options?: ISegmentCLIOptions): Bluebird<Segment2.IWord[]>;
/**
 * 處理文字並返回格式化結果
 *
 * 對文字進行分詞、格式化（換行符號、簡繁轉換）並返回最終結果。
 *
 * @param text - 待處理的文字
 * @param options - 選項物件
 * @returns 處理後的文字
 */
export declare function processText(text: string, options?: ISegmentCLIOptions): Bluebird<string>;
/**
 * 核心處理文字函數
 *
 * 執行文字處理的核心邏輯，包括分詞、換行符號處理、簡繁轉換。
 *
 * @param segment - 分詞器實例
 * @param text - 待處理的文字
 * @param options - 選項物件
 * @returns 處理後的文字
 */
export declare function processTextCore(segment: ITSResolvable<Segment2>, text: string, options?: ISegmentCLIOptions): Bluebird<string>;
/**
 * 處理檔案並返回格式化結果
 *
 * 讀取檔案內容，進行分詞處理並返回格式化後的結果。
 *
 * @param file - 檔案路徑
 * @param options - 選項物件
 * @returns 處理後的文字
 */
export declare function processFile(file: string, options?: ISegmentCLIOptions): Bluebird<string>;
/**
 * CLI 分詞錯誤
 *
 * 用於表示 novel-segment-cli 操作中發生的錯誤。
 */
export declare class SegmentCliError extends Error {
}
/**
 * 讀取檔案
 *
 * 讀取指定檔案並自動偵測編碼，回傳 Buffer 物件。
 *
 * @param file - 檔案路徑
 * @param options - 選項物件
 * @returns 檔案內容的 Buffer
 */
export declare function readFile(file: string, options?: ISegmentCLIOptions): Bluebird<Buffer>;
/**
 * 修正與補全選項
 *
 * 處理選項物件，設定預設值並根據 mode 選擇正確的快取鍵名。
 *
 * @param options - 原始選項物件
 * @returns 修正後的選項物件
 */
export declare function fixOptions<T extends ISegmentCLIOptions>(options?: T): T & ISegmentCLIOptions;
/**
 * 取得 Cacache 實例
 *
 * 回傳快取管理實例，若不存在則建立新的單例。
 *
 * @param options - 選項物件
 * @returns Cacache 實例
 */
export declare function getCacache(options?: ISegmentCLIOptions): Bluebird<Cacache>;
/**
 * 重置分詞器
 *
 * 清除快取的分詞器實例，強制下次重新初始化。
 */
export declare function resetSegment(): void;
/**
 * 取得分詞器實例
 *
 * 回傳已初始化並快取的分詞器實例。包含完整的字典載入與快取邏輯。
 *
 * 處理流程：
 * 1. 載入或建立 Cacache 實例
 * 2. 檢查是否有可用的快取字典
 * 3. 比對版本號，若版本不同則重新初始化
 * 4. 載入黑名單與同義詞字典
 * 5. 建立最終的字典資料表
 * 6. 儲存更新後的快取（若需要）
 *
 * @param options - 選項物件
 * @returns 分詞器實例
 */
export declare function getSegment(options?: ISegmentCLIOptions): Bluebird<Segment2>;
/**
 * 快取資訊資料結構
 *
 * 儲存字典大小與版本資訊，用於判斷是否需要重新載入。
 */
export interface IDataCacheInfo {
    /** 主字典總數 */
    size_db_dict?: number;
    /** 同義詞總數 */
    size_segment?: number;
    /** 主字典數量差異 */
    size_db_dict_diff?: number;
    /** 同義詞數量差異 */
    size_segment_diff?: number;
    /** 各套件版本資訊 */
    version?: {
        'novel-segment-cli'?: string;
        'novel-segment'?: string;
        'segment-dict'?: string;
    };
}
/**
 * 快取資料結構
 *
 * 包含快取資訊與完整的字典資料。
 */
export interface IDataCache {
    /** 上次的快取資訊 */
    last?: IDataCacheInfo;
    /** 目前的快取資訊 */
    current?: IDataCacheInfo;
    /** 字典資料 */
    DICT?: any;
}
/**
 * 載入快取資訊
 *
 * 讀取快取的中繼資訊（版本、大小等），用於判斷快取有效性。
 *
 * @param options - 選項物件
 * @returns 快取資訊物件
 */
export declare function loadCacheInfo(options?: ISegmentCLIOptions): Bluebird<IDataCache>;
/**
 * 載入快取資料庫
 *
 * 讀取儲存的字典資料庫，包含完整的字典內容。
 *
 * @param options - 選項物件
 * @returns 快取資料庫或 null
 */
export declare function loadCacheDb(options?: ISegmentCLIOptions): Bluebird<IDataCache>;
/**
 * 移除快取
 *
 * 清除所有相關的快取資料，包括不同模式（一般/小說）的快取。
 *
 * @param options - 選項物件
 */
export declare function removeCache(options?: ISegmentCLIOptions): Bluebird<void[]>;
/**
 * 重置快取
 *
 * 清除快取的 Cacache 實例，強制下次重新建立。
 */
export declare function resetCache(): void;
