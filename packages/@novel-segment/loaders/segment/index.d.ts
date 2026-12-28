/**
 * 斷詞字典載入器模組 (Segment Dictionary Loader)
 *
 * 提供斷詞字典檔案的載入功能。
 * 字典格式為：詞語|詞性|詞頻
 *
 * @module @novel-segment/loaders/segment
 */
import { LoaderClass } from '@novel-segment/dict-loader-core';
/**
 * 字典行類型
 *
 * 每行包含：詞語、詞性、詞頻，以及選擇性的額外資料。
 */
export type IDictRow<T = string> = {
    0: string;
    1: number;
    2: number;
    [index: number]: T | string | number;
} & Array<string | number>;
/**
 * 字典類型
 *
 * 字典行的陣列
 */
export type IDict = IDictRow[];
/**
 * 斷詞字典載入器實例
 *
 * 使用 LoaderClass 配置的斷詞字典格式載入器。
 * 解析格式：詞語|詞性|詞頻
 */
declare const libLoader: LoaderClass<IDict, IDictRow<string>, import("@novel-segment/dict-loader-core").IRuntime>;
/**
 * 非同步載入斷詞字典
 */
export declare const load: typeof libLoader.load;
/**
 * 同步載入斷詞字典
 */
export declare const loadSync: typeof libLoader.loadSync;
/**
 * 非同步載入斷詞字典串流
 */
export declare const loadStream: typeof libLoader.loadStream;
/**
 * 同步載入斷詞字典串流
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
export declare const Loader: LoaderClass<IDict, IDictRow<string>, import("@novel-segment/dict-loader-core").IRuntime>;
declare const _default: typeof libLoader.load;
export default _default;
