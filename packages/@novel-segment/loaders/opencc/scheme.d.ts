/**
 * OpenCC 方案字典載入器模組 (OpenCC Scheme Dictionary Loader)
 *
 * 提供 OpenCC 方案格式字典檔案的載入功能。
 * 方案格式支援一對多的詞彙對應，並可包含額外的方案資訊。
 *
 * 格式範例：
 * - 詞彙	對應詞1 對應詞2	方案名稱
 * - 詞彙	對應詞1 對應詞2
 *
 * @module @novel-segment/loaders/opencc/scheme
 */
import Bluebird from 'bluebird';
import { LoaderClass } from '@novel-segment/dict-loader-core';
/**
 * 字典行類型
 *
 * 每行包含：原始詞彙、對應詞彙陣列、選擇性方案名稱。
 */
export type IDictRow = [string, string[], string] | [string, string[]];
/**
 * 字典類型
 *
 * 字典行的陣列
 */
export type IDict = IDictRow[];
/**
 * OpenCC 方案字典載入器實例
 *
 * 使用 LoaderClass 配置的 OpenCC 方案格式載入器。
 */
declare const libLoader: LoaderClass<IDict, IDictRow, import("@novel-segment/dict-loader-core").IRuntime>;
/**
 * 非同步載入 OpenCC 方案字典
 */
export declare const load: typeof libLoader.load;
/**
 * 同步載入 OpenCC 方案字典
 */
export declare const loadSync: typeof libLoader.loadSync;
/**
 * 非同步載入 OpenCC 方案字典串流
 */
export declare const loadStream: typeof libLoader.loadStream;
/**
 * 同步載入 OpenCC 方案字典串流
 */
export declare const loadStreamSync: typeof libLoader.loadStreamSync;
/**
 * 解析單行
 */
export declare const parseLine: typeof libLoader.parseLine;
/**
 * 將資料行轉換回字串
 */
export declare const stringifyLine: typeof libLoader.stringifyLine;
/**
 * 序列化資料陣列
 */
export declare const serialize: typeof libLoader.serialize;
/**
 * 載入器實例
 */
export declare const Loader: LoaderClass<IDict, IDictRow, import("@novel-segment/dict-loader-core").IRuntime>;
declare const _default: (file: import("@novel-segment/dict-loader-core").ILineInput, options?: import("@novel-segment/dict-loader-core").IOptions<IDict, IDictRow, import("@novel-segment/dict-loader-core").IRuntime>) => Bluebird<IDict>;
export default _default;
