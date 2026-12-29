"use strict";
/**
 * 有界 LRU 模組 (Bounded Least Recently Used)
 *
 * 以兩段式門檻控制記憶體占用：項目數達 limit + buffer 才剪裁回 limit，
 * 使大量內容或長時間存活的場景不會在記憶體內累積無界項目。
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.LRU = void 0;
exports.shouldTrimBounded = shouldTrimBounded;
/**
 * 是否已達有界保留門檻
 *
 * 項目數達 limit + buffer 才需剪裁，使高於 limit 的部分僅在逾越極限時發生；
 * 若每次寫入皆淘汰，實際容量會退化為 limit，緩衝形同虛設。
 *
 * @param {number} size - 目前項目數
 * @param {IBoundedOptions} options - 有界保留門檻
 * @returns {boolean} 是否需要剪裁
 */
function shouldTrimBounded(size, options) {
    var _a;
    return size >= options.limit + ((_a = options.buffer) !== null && _a !== void 0 ? _a : 0);
}
/**
 * 有界 LRU 集合 (Bounded Least Recently Used)
 *
 * 依最近使用順序淘汰：讀取與寫入皆使該項目成為最近使用，
 * 項目數達 limit + buffer 時，由最久未使用一端剪裁回 limit。
 *
 * @template TKey - 鍵型別
 * @template TValue - 值型別
 */
class LRU {
    /**
     * 建構子
     *
     * @param {IBoundedOptions} options - 有界保留門檻
     */
    constructor(options) {
        this.options = { ...options };
        this.entries = new Map();
    }
    get size() {
        return this.entries.size;
    }
    /**
     * 讀取項目
     *
     * 讀取即視為最近使用，該項目會延後淘汰。
     *
     * @param {TKey} key - 鍵
     * @returns {TValue | undefined} 值；鍵不存在時為 undefined
     */
    get(key) {
        if (!this.entries.has(key)) {
            return undefined;
        }
        /** 重新插入使項目移至迭代序尾端，剪裁時改由另一端淘汰 */
        const value = this.entries.get(key);
        this.entries.delete(key);
        this.entries.set(key, value);
        return value;
    }
    /**
     * 寫入項目
     *
     * 寫入後檢查是否逾越極限並剪裁。
     *
     * @param {TKey} key - 鍵
     * @param {TValue} value - 值
     * @returns {this} 此實例
     */
    set(key, value) {
        /** 重新插入以更新使用順序，既有鍵不會保留在舊位置 */
        if (this.entries.has(key)) {
            this.entries.delete(key);
        }
        this.entries.set(key, value);
        this.trim();
        return this;
    }
    /**
     * 查詢項目是否存在
     *
     * 僅查詢，不更新使用順序。
     *
     * @param {TKey} key - 鍵
     * @returns {boolean} 鍵是否存在
     */
    has(key) {
        return this.entries.has(key);
    }
    delete(key) {
        return this.entries.delete(key);
    }
    clear() {
        this.entries.clear();
    }
    /**
     * 剪裁至保留上限
     */
    trim() {
        if (!shouldTrimBounded(this.entries.size, this.options)) {
            return;
        }
        /** Map 迭代序即插入序，居首者為最久未使用 */
        while (this.entries.size > this.options.limit) {
            const oldest = this.entries.keys().next();
            if (oldest.done) {
                break;
            }
            this.entries.delete(oldest.value);
        }
    }
}
exports.LRU = LRU;
//# sourceMappingURL=lru.js.map