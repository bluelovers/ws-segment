/**
 * 同步串流載入器模組 (Synchronous Stream Loader)
 *
 * 提供字典檔案的同步串流載入功能。
 * 使用自訂的同步可讀串流實作，允許在需要同步操作的場景下使用串流 API。
 */
import { Readable } from 'stream';
import { IOptions, IStreamLine, IStreamLineWithValue } from './line';
import { ILoadStreamOptions } from './stream';
/**
 * 建立同步載入串流
 *
 * 建立一個可讀串流，同步載入檔案並收集解析後的資料。
 * 此函式是字典載入器的同步版本，適用於需要阻塞式載入的場景。
 *
 * @template T - 資料類型
 * @param {string} file - 檔案路徑
 * @param {ILoadStreamOptions<T>} options - 載入串流選項
 * @returns {IStreamLineWithValue<T>} 帶值的串流
 */
export declare function createLoadStreamSync<T>(file: string, options?: ILoadStreamOptions<T>): IStreamLineWithValue<T>;
/**
 * 建立同步逐行串流讀取器
 *
 * @param {string} file - 檔案路徑
 * @param {IOptions} options - 串流選項
 * @returns {IStreamLine} 逐行串流
 */
export declare function createStreamLineSync(file: string, options: IOptions): IStreamLine;
/**
 * 建立同步逐行串流讀取器
 *
 * @param {string} file - 檔案路徑
 * @param {Function} [fn] - 選擇性的每行轉換函式
 * @param {IOptions} [options] - 串流選項
 * @returns {IStreamLine} 逐行串流
 */
export declare function createStreamLineSync(file: string, fn?: (data: string) => any, options?: IOptions): IStreamLine;
/**
 * 建立同步可讀串流
 *
 * @param {string} file - 檔案路徑
 * @returns {ReadableSync} 同步可讀串流
 */
export declare function createReadStreamSync(file: string): ReadableSync;
/**
 * 同步可讀串流類別
 *
 * 自訂的 Readable 串流實作，以同步方式讀取檔案。
 * 這允許在需要同步操作的場景下使用串流 API 處理檔案。
 */
export declare class ReadableSync extends Readable {
    /**
     * 檔案描述符
     */
    protected fd: number;
    /**
     * 檔案開啟旗標
     */
    protected flags: string | number;
    /**
     * 已讀取的總位元組數
     */
    bytesRead: number;
    /**
     * 檔案路徑
     */
    path: string;
    /**
     * 檔案結尾旗標
     */
    protected fdEnd: boolean;
    /**
     * 串流選項
     */
    protected options: {
        /**
         * 每次讀取操作的區塊大小
         */
        readChunk: number;
    };
    /**
     * 建構子
     *
     * 初始化同步可讀串流。
     *
     * @param {string} file - 檔案路徑或檔案描述符
     */
    constructor(file: string);
    /**
     * 內部讀取方法
     *
     * 同步讀取檔案中的所有資料。
     * 此方法會被串流機制呼叫，將資料推入串流佇列。
     *
     * @override
     * @param {number} size - 建議的讀取大小
     * @returns {Buffer} 讀取的資料
     */
    _read(size: number): Buffer;
    /**
     * 低階讀取方法
     *
     * 從檔案讀取單一區塊的資料。
     * 此方法執行實際的檔案讀取操作。
     *
     * @param {number} size - 建議的讀取大小
     * @returns {Buffer | null} 讀取的資料，若到達 EOF 則返回 null
     */
    __read(size: number): Buffer;
    /**
     * 執行串流
     *
     * 啟動同步讀取程序。
     * 發出 'ready' 事件並讀取所有資料直到 EOF。
     *
     * @returns {this} 返回此實例
     */
    run(): this;
}
export default createLoadStreamSync;
