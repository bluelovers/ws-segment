/**
 * OpenCC 字典載入器模組 (OpenCC Dictionary Loader)
 *
 * 提供 OpenCC（開放中文轉換）格式字典檔案的載入功能。
 * OpenCC 字典格式為以 Tab 分隔的詞彙對應表。
 *
 * 格式範例：
 * - 詞彙1	詞彙2	（以 Tab 分隔）
 *
 * @module @novel-segment/loaders/opencc
 */
import Bluebird from 'bluebird';
import { LoaderClass } from '@novel-segment/dict-loader-core';
/**
 * 字典行類型
 *
 * 每行為字串陣列，包含對應的詞彙。
 */
export type IDictRow = string[];
/**
 * 字典類型
 *
 * 字典行的陣列
 */
export type IDict = IDictRow[];
/**
 * OpenCC 字典載入器實例
 *
 * 使用 LoaderClass 配置的 OpenCC 格式載入器。
 */
declare const libLoader: LoaderClass<IDict, IDictRow, import("@novel-segment/dict-loader-core").IRuntime>;
/**
 * 非同步載入 OpenCC 字典
 */
export declare const load: typeof libLoader.load;
/**
 * 同步載入 OpenCC 字典
 */
export declare const loadSync: typeof libLoader.loadSync;
/**
 * 非同步載入 OpenCC 字典串流
 */
export declare const loadStream: typeof libLoader.loadStream;
/**
 * 同步載入 OpenCC 字典串流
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
