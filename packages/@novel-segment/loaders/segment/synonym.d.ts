/**
 * 同義詞字典載入器模組 (Synonym Dictionary Loader)
 *
 * 提供同義詞字典檔案的載入功能。
 * 字典格式為以逗號分隔的同義詞列表。
 *
 * 格式範例：
 * - 詞彙1,詞彙2,詞彙3
 *
 * @module @novel-segment/loaders/segment/synonym
 */
import Promise = require('bluebird');
import { LoaderClass } from '@novel-segment/dict-loader-core';
import { ArrayTwoOrMore } from '@novel-segment/types';
/**
 * 字典行類型
 *
 * 每行為包含兩個或更多同義詞的陣列。
 */
export type IDictRow = ArrayTwoOrMore<string>;
/**
 * 字典類型
 *
 * 字典行的陣列
 */
export type IDict = IDictRow[];
/**
 * 同義詞字典載入器實例
 *
 * 使用 LoaderClass 配置的同義詞字典格式載入器。
 */
declare const libLoader: LoaderClass<IDict, IDictRow, import("@novel-segment/dict-loader-core").IRuntime>;
/**
 * 非同步載入同義詞字典
 */
export declare const load: typeof libLoader.load;
/**
 * 同步載入同義詞字典
 */
export declare const loadSync: typeof libLoader.loadSync;
/**
 * 非同步載入同義詞字典串流
 */
export declare const loadStream: typeof libLoader.loadStream;
/**
 * 同步載入同義詞字典串流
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
declare const _default: (file: import("@novel-segment/dict-loader-core").ILineInput, options?: import("@novel-segment/dict-loader-core").IOptions<IDict, IDictRow, import("@novel-segment/dict-loader-core").IRuntime>) => Promise<IDict>;
export default _default;
