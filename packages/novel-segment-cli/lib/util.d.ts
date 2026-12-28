import { Console } from 'debug-color2';
/**
 * 主控制台輸出物件
 *
 * 用於一般訊息的輸出，支援顏色與格式化。
 *
 * @example
 * console.info('訊息');
 * console.warn('警告');
 */
export declare const console: Console;
/**
 * 除錯控制台輸出物件
 *
 * 用於除錯訊息的輸出，包含時間標記與標籤。
 *
 * @example
 * debugConsole.debug('除錯訊息');
 */
export declare const debugConsole: Console;
/**
 * 啟用或停用除錯模式
 *
 * 控制除錯控制台的輸出開關。
 *
 * @param bool - 布林值，true 啟用，false 停用，若為 undefined 则切換
 * @returns 目前的除錯狀態
 */
export declare function enableDebug(bool?: boolean): boolean;
/**
 * 取得快取目錄路徑
 *
 * 取得用於儲存快取的目錄路徑，可選擇使用全域快取目錄。
 *
 * @param useGlobal - 是否使用全域快取
 * @returns 快取目錄路徑
 */
export declare function getCacheDirPath(useGlobal?: boolean): string;
/**
 * 強制執行垃圾回收
 *
 * 嘗試呼叫 Node.js 的 gc() 函數釋放記憶體。
 *
 * @returns 是否成功執行垃圾回收
 */
export declare function freeGC(): boolean;
declare const _default: typeof import("./util");
export default _default;
