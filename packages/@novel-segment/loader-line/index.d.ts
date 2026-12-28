/**
 * 行式載入器 (Line Loader) 模組
 *
 * 用於載入簡單的文字檔案，每行作為獨立的項目。
 * 適用於載入每行一個詞條的簡單字典檔案。
 */
import { LoaderClass } from '@novel-segment/dict-loader-core';
/**
 * 字典行類型
 *
 * 每行為一個簡單字串。
 */
export type IDictRow = string;
/**
 * 字典類型
 *
 * 字串行陣列。
 */
export type IDict = IDictRow[];
/**
 * 行式載入器實例
 *
 * 已配置為逐行載入的載入器實例。
 */
declare const libLoader: LoaderClass<IDict, string, import("@novel-segment/dict-loader-core").IRuntime>;
/**
 * 非同步載入字典
 */
export declare const load: typeof libLoader.load;
/**
 * 同步載入字典
 */
export declare const loadSync: typeof libLoader.loadSync;
/**
 * 以串流方式載入字典
 */
export declare const loadStream: typeof libLoader.loadStream;
/**
 * 以同步串流方式載入字典
 */
export declare const loadStreamSync: typeof libLoader.loadStreamSync;
/**
 * 解析單行
 */
export declare const parseLine: typeof libLoader.parseLine;
/**
 * 字串化資料行
 */
export declare const stringifyLine: typeof libLoader.stringifyLine;
/**
 * 序列化資料陣列
 */
export declare const serialize: typeof libLoader.serialize;
/**
 * 載入器實例
 */
export declare const Loader: LoaderClass<IDict, string, import("@novel-segment/dict-loader-core").IRuntime>;
declare const _default: (file: import("@novel-segment/dict-loader-core").ILineInput, options?: import("@novel-segment/dict-loader-core").IOptions<IDict, string, import("@novel-segment/dict-loader-core").IRuntime>) => import("bluebird")<IDict>;
export default _default;
