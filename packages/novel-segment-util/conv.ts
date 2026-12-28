/**
 * Created by user on 2019/3/20.
 */

import { toHalfWidth } from '@lazy-cjk/fullhalf';
import { slugify } from '@lazy-cjk/zh-slugify';

/**
 * 取得詞語的 CJK 標準化識別 ID
 *
 * 以 slugify 轉為半形小寫形式，用於字典排序與分組比對。
 *
 * @param w - 要標準化的詞語
 * @param USE_CJK_MODE - CJK 模式常數（目前未使用）
 * @returns 標準化後的識別 ID
 */
export function getCjkName(w: string, USE_CJK_MODE?: number)
{
	let cjk_id = slugify(w, true);

	return toHalfWidth(cjk_id).toLocaleLowerCase();
}

export default getCjkName;
