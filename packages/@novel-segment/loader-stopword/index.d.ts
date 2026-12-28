/**
 * 分隔詞 (Stopword, Separator) 載入器模組
 *
 * 用於載入分隔詞字典檔案，
 * 每行內容會在加入字典前進行修剪。
 *
 * Created by user on 2018/4/14/014.
 *
 * @module @novel-segment/loader-stopword
 */
import { LoaderClass } from '@novel-segment/dict-loader-core';
/**
 * 字典行類型
 *
 * 每行為一個分隔詞字串。
 */
export type IDictRow = string;
/**
 * 字典類型
 *
 * 分隔詞字串陣列。
 */
export type IDict = IDictRow[];
/**
 * 分隔詞載入器實例
 *
 * 已配置分隔詞載入功能的載入器實例，包含修剪功能。
 */
declare const libLoader: LoaderClass<IDict, string, import("@novel-segment/dict-loader-core").IRuntime>;
/**
 * 非同步載入分隔詞字典
 */
export declare const load: typeof libLoader.load;
/**
 * 同步載入分隔詞字典
 */
export declare const loadSync: typeof libLoader.loadSync;
/**
 * 以串流方式載入分隔詞字典
 */
export declare const loadStream: typeof libLoader.loadStream;
/**
 * 以同步串流方式載入分隔詞字典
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
 * 載入器實例
 */
export declare const Loader: LoaderClass<IDict, string, import("@novel-segment/dict-loader-core").IRuntime>;
declare const _default: (file: import("@novel-segment/dict-loader-core").ILineInput, options?: import("@novel-segment/dict-loader-core").IOptions<IDict, string, import("@novel-segment/dict-loader-core").IRuntime>) => import("bluebird")<IDict>;
export default _default;
