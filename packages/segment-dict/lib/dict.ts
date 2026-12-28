/**
 * Created by user on 2020/5/11.
 */

import { DICT_ROOT } from '../';
import { join } from 'path';

export type IDictID = 'jieba-js' | 'nodejieba' | 'segment' | 'stopword' | 'synonym';

/**
 * 組出指定字典檔位於字典根目錄 (DICT_ROOT) 下的完整路徑
 *
 * @param id - 字典識別碼
 * @param file - 字典檔名
 * @param argv - 附加的路徑片段
 * @returns 字典檔的完整路徑
 */
export function getDictPath(id: IDictID, file: string, ...argv: string[])
{
	return join(DICT_ROOT, ...[id, file].concat(argv));
}

export default getDictPath;
