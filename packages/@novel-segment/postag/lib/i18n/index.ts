/**
 * 國際化模組 (i18n Module)
 *
 * 提供詞性標記的多語言名稱轉換功能，
 * 支援英文、簡體中文、繁體中文三種語言。
 *
 * @module @novel-segment/postag
 */

import POSTAG_KEYS from '../keys';
import POSTAG from '../postag/ids';
import CHSNAME from '../postag/chs';
import ZHNAME from '../postag/cht';
import ENNAME from '../postag/en';
import getPOSTagTranslator from '../util/getPOSTagTranslator';

/**
 * 以小寫鍵值建立別名，使大小寫不同的寫法皆可查表
 */
POSTAG_KEYS.forEach(function (key)
{
	/** 取得鍵值的小寫形式 */
	let lc = key.toLowerCase();

	/**
	 * 若小寫鍵值不存在則建立別名，避免覆寫既有定義
	 */
	// @ts-ignore
	POSTAG[lc] ??= POSTAG[key];
	// @ts-ignore
	CHSNAME[lc] ??= CHSNAME[key];
	// @ts-ignore
	ZHNAME[lc] ??= ZHNAME[key];
	// @ts-ignore
	ENNAME[lc] ??= ENNAME[key];
});

/**
 * 將詞性標記代碼轉換為英文名稱的轉換器
 */
export const enName = getPOSTagTranslator(POSTAG, ENNAME);

/**
 * 將詞性標記代碼轉換為簡體中文名稱的轉換器
 */
export const chsName = getPOSTagTranslator(POSTAG, CHSNAME);

/**
 * 將詞性標記代碼轉換為繁體中文名稱的轉換器
 */
export const zhName = getPOSTagTranslator(POSTAG, ZHNAME);
