/**
 * 載入器模組工廠
 *
 * 提供動態載入各種字典載入器的工廠函式。
 * 支援的載入器類型：line、stopword、jieba、opencc、segment。
 */

import { IRequireModule, isUndefined } from './types';

/**
 * 取得載入器的預設匯出
 *
 * 根據 ID 取得對應載入器的預設匯出函式。
 *
 * @param {'line'} id - 行式載入器 ID
 * @returns {typeof import('../line').default} 行式載入器
 *
 * @param {'stopword'} id - 分隔詞載入器 ID
 * @returns {typeof import('../stopword').default} 分隔詞載入器
 *
 * @param {'jieba'} id - 結巴載入器 ID
 * @returns {typeof import('../jieba').default} 結巴載入器
 *
 * @param {'opencc'} id - OpenCC 載入器 ID
 * @returns {typeof import('../opencc').default} OpenCC 載入器
 *
 * @param {'opencc'} id - OpenCC 載入器 ID
 * @param {'scheme'} subtype - 方案子類型
 * @returns {typeof import('../opencc/scheme').default} OpenCC 方案載入器
 *
 * @param {'segment'} id - 斷詞載入器 ID
 * @returns {typeof import('../segment').default} 斷詞載入器
 *
 * @param {'segment'} id - 斷詞載入器 ID
 * @param {'synonym'} subtype - 同義詞子類型
 * @returns {typeof import('../segment/synonym').default} 同義詞載入器
 */
export function requireDefault(id: 'line'): typeof import('../line').default
export function requireDefault(id: 'stopword'): typeof import('../stopword').default
export function requireDefault(id: 'jieba'): typeof import('../jieba').default
export function requireDefault(id: 'opencc'): typeof import('../opencc').default
export function requireDefault(id: 'opencc', subtype: 'scheme'): typeof import('../opencc/scheme').default
export function requireDefault(id: 'segment'): typeof import('../segment').default
export function requireDefault(id: 'segment', subtype: 'synonym'): typeof import('../segment/synonym').default
export function requireDefault<T = any>(id, subtype?: string): (file: string) => Promise<T>
export function requireDefault(id, subtype?)
{
	return requireModule(id, subtype).default as any;
}

/**
 * 取得載入器模組
 *
 * 根據 ID 取得對應的載入器模組（包含所有匯出）。
 *
 * @param {string} id - 載入器 ID
 * @param {string} [subtype] - 子類型
 * @returns {IRequireModule<T>} 載入器模組
 * @throws {Error} 當 ID 或子類型不存在時
 */
export function requireModule(id: 'line'): typeof import('../line')
export function requireModule(id: 'stopword'): typeof import('../stopword')
export function requireModule(id: 'jieba'): typeof import('../jieba')
export function requireModule(id: 'opencc'): typeof import('../opencc')
export function requireModule(id: 'opencc', subtype: 'scheme'): typeof import('../opencc/scheme')
export function requireModule(id: 'segment'): typeof import('../segment')
export function requireModule(id: 'segment', subtype: 'synonym'): typeof import('../segment/synonym')
export function requireModule<T = any>(id: string, subtype?: string): IRequireModule<T>
export function requireModule(id, subtype?)
{
	if (id === 'line' && isUndefined(subtype)) return require('../line');
	if (id === 'stopword' && isUndefined(subtype)) return require('../stopword');
	if (id === 'jieba' && isUndefined(subtype)) return require('../jieba');
	if (id === 'opencc' && isUndefined(subtype)) return require('../opencc');
	if (id === 'opencc' && subtype === 'scheme') return require('../opencc/scheme');
	if (id === 'segment' && isUndefined(subtype)) return require('../segment');
	if (id === 'segment' && subtype === 'synonym') return require('../segment/synonym');

	throw new Error(`module not defined. id: ${id}, subtype: ${subtype}`)
}
