/**
 * 字典表格模組 (Dictionary Table)
 */
import { IDictRow } from '@novel-segment/loaders/segment';
import { AbstractTableDictCore, IDICT, IDICT2, IOptions } from '@novel-segment/table-core-abstract';
import { IWord } from '@novel-segment/types';
/**
 * 字典詞條資料結構
 *
 * 儲存每個詞語的詞性、頻率與同步狀態。
 */
export type ITableDictRow = {
    /**
     * 詞性 (Part of Speech)
     *
     * 使用位元遮罩表示詞性標記。
     */
    p: number;
    /**
     * 詞頻 (Frequency)
     *
     * 詞語在語料庫中的出現頻率。
     */
    f: number;
    /**
     * 同步標記 (Sync Flag)
     *
     * 標記詞條是否已同步處理。
     */
    s?: boolean;
};
export { IDICT, IDICT2, IOptions };
/**
 * 檢查值是否非數字
 *
 * 型別守衛函式，判斷值是否為非數字類型或 NaN。
 *
 * @template T - 輸入值的類型
 * @param {T} val - 要檢查的值
 * @returns {boolean} 若非數字或 NaN 則返回 true
 */
export declare function notNum<T>(val: T): val is Exclude<T, number>;
/**
 * 字典表格類別
 *
 * 主要的字典表格實作，用於儲存詞語及其詞性、詞頻等資訊。
 * 支援自動簡繁轉換功能，可自動為詞語建立簡體、繁體、日文漢字等變體。
 *
 * @todo 掛接其他 dict
 */
export declare class TableDict extends AbstractTableDictCore<ITableDictRow> {
    /**
     * 主字典表格
     *
     * 以詞語為鍵，儲存 ITableDictRow 資料。
     */
    TABLE: IDICT<ITableDictRow>;
    /**
     * 二維字典表格
     *
     * 以詞語長度為第一層鍵，詞語為第二層鍵。
     */
    TABLE2: IDICT2<ITableDictRow>;
    /**
     * 檢查詞語是否存在於表格中
     *
     * 覆寫父類別方法，返回 ITableDictRow 類型。
     *
     * @override
     * @param {IWord | IDictRow | string} data - 輸入資料
     * @returns {ITableDictRow} 詞條資料
     */
    exists(data: IWord | IDictRow | string): ITableDictRow;
    /**
     * 內部輸入處理方法
     *
     * 將各種格式的輸入資料統一轉換為標準格式。
     * 支援字串、陣列或 IWord 物件格式。
     *
     * @protected
     * @param {IWord | IDictRow | string} data - 輸入資料
     * @param {boolean} [skipExists] - 是否跳過查詢現有詞條以填充預設值
     * @returns {{ data: { w: string, p: number, f: number }, plus: Array<string | number> }} 處理後的資料物件，包含詞語資料與額外欄位
     */
    protected __handleInput(data: IWord | IDictRow | string, skipExists?: boolean): {
        data: {
            w: string;
            p: number;
            f: number;
        };
        plus: (string | number)[];
    };
    /**
     * 新增詞語到表格
     *
     * 將詞語及其詞性、詞頻加入字典表格。
     * 若啟用 autoCjk 選項，會自動建立簡繁轉換變體。
     *
     * 若未跳過查詢且詞性或詞頻為 null，則嘗試從現有詞條繼承值
     * 此邏輯用於更新現有詞條時保留原有的詞性或詞頻值。
     *
     * 條件說明：
     * - !skipExists: 允許查詢現有詞條（skipExists 為 false 或 undefined）
     * - p === null: 詞性未提供（明確傳入 null）
     * - f === null: 詞頻未提供（明確傳入 null）
     *
     * @param {IWord | IDictRow | string} data - 輸入資料
     * @param {boolean} [skipExists] - 若詞語已存在則跳過
     * @returns {this} 返回實例以支援鏈式呼叫
     */
    add(data: IWord | IDictRow | string, skipExists?: boolean): this;
    /**
     * 內部新增方法
     *
     * 實際執行將詞語加入表格的邏輯。
     * 同時更新主字典表格與二維字典表格。
     *
     * @protected
     * @param {Object} param0 - 詞條參數
     * @param {string} param0.w - 詞語
     * @param {number} param0.p - 詞性
     * @param {number} param0.f - 詞頻
     * @param {boolean} [param0.s] - 同步標記
     */
    protected _add({ w, p, f, s }: {
        w: string;
        p: number;
        f: number;
        s?: boolean;
    }): void;
    /**
     * 從表格移除詞語
     *
     * 從字典表格中移除指定的詞語。
     * 同時從主字典表格與二維字典表格中移除。
     *
     * @override
     * @param {IWord | IDictRow | string} target - 要移除的詞語
     * @returns {this} 返回實例以支援鏈式呼叫
     */
    remove(target: IWord | IDictRow | string): this;
    /**
     * 內部移除方法
     *
     * 實際執行從表格移除詞語的邏輯。
     *
     * @override
     * @protected
     * @param {IWord} param0 - 詞條參數
     * @param {string} param0.w - 詞語
     * @param {number} [param0.p] - 詞性
     * @param {number} [param0.f] - 詞頻
     * @param {boolean} [param0.s] - 同步標記
     * @returns {this} 返回實例以支援鏈式呼叫
     */
    protected _remove({ w, p, f, s }: IWord): this;
    /**
     * 將表格序列化為字串
     *
     * 將目前的字典表格匯出為行格式的字串。
     * 每行格式為：詞語 詞性 詞頻
     *
     * @override
     * @param {string} [LF="\n"] - 換行符號
     * @returns {string} 序列化後的字串
     */
    stringify(LF?: string): string;
}
export default TableDict;
