/**
 * 斷言工具模組 (Assertion Utility)
 *
 * 提供用於測試斷詞結果的匹配 (Lazy Match) 功能。
 * 支援有序匹配、多重選項匹配及同義詞匹配等測試場景。
 */

import { inspect } from 'util';
import { fail } from 'assert';

/**
 * 匹配選項介面
 *
 * 定義匹配函數的可選參數。
 */
export interface IOptionsLazyMatch
{
	/**
	 * 是否只取第一個匹配項
	 *
	 * 當設為 true 時，對於陣列類型的匹配目標，
	 * 會在找到第一個符合條件的項目後停止搜尋。
	 */
	firstOne?: boolean,

	/**
	 * 自訂檢視函式
	 *
	 * 用於格式化輸出結果，便於錯誤訊息的除錯。
	 * 預設使用 Node.js 的 util.inspect。
	 *
	 * @example
	 * inspectFn = chai.util.inspect
	 * @example
	 * import { inspect } from 'util';
	 * inspectFn = inspect
	 */
	inspectFn?(input: any, ...argv: any[]): any,

	/**
	 * 不拋出錯誤，改為回傳失敗詞彙
	 *
	 * 當設為 true 時，函數不會拋出錯誤，
	 * 而是回傳包含匹配結果和失敗詞彙的物件。
	 */
	notThrowError?: boolean,
}

/**
 * 匹配核心結果介面
 *
 * 當 notThrowError 為 true 時回傳的結果結構。
 */
export interface ILazyMatchCoreResult
{
	/**
	 * 是否匹配成功
	 */
	matched: boolean;

	/**
	 * 匹配失敗的詞彙清單
	 */
	failedWords: string[];
}

export interface ILazyMatchArrayResult extends ILazyMatchCoreResult
{
	/** 成功匹配的預期組合索引，未匹配時為 -1 */
	entryIndex?: number;

	/** 成功匹配的預期詞彙組合內容 */
	entryMatched?: Parameters<typeof lazyMatch>['1'];
}

/**
 * 反向匹配核心結果介面 (Lazy Negative Match Core Result)
 *
 * 當 notThrowError 為 true 時回傳的結果結構（反向匹配用）。
 */
export interface ILazyMatchNotCoreResult
{
	/**
	 * 是否通過測試（不包含指定組合）
	 */
	matched: boolean;

	/**
	 * 找到不應存在的詞彙清單
	 */
	failedWords: string[];
}

/**
 * 處理匹配選項
 *
 * 將傳入的選項參數進行標準化處理，填補預設值。
 *
 * @param {IOptionsLazyMatch} [options={}] - 匹配選項
 * @returns {Required<IOptionsLazyMatch>} 標準化後的選項
 */
export function _handleLazyMatchOptions(options: IOptionsLazyMatch = {})
{
	options ??= {};
	return {
		...options ,
		inspectFn: options.inspectFn ?? inspect,
	}
}

/**
 * 有序匹配核心函數
 *
 * 驗證斷詞結果是否按順序包含指定的詞彙，並回傳匹配結果與失敗詞彙。
 * 此函數為 lazyMatch 的核心實作，支援 notThrowError 選項。
 *
 * @param {string[]} a - 斷詞結果陣列
 * @param {string[] | (string | string[])[]} b - 預期包含的詞彙
 * @param {IOptionsLazyMatch} [options={}] - 匹配選項
 * @returns {ILazyMatchCoreResult} 匹配結果與失敗詞彙
 */
export function _lazyMatchCore(a: string[], b: string[] | (string | string[])[], options: IOptionsLazyMatch = {}): ILazyMatchCoreResult
{
	/** 當前匹配索引位置 */
	let i: number = null;

	const { firstOne } = _handleLazyMatchOptions(options);

	/** 失敗詞彙清單 */
	const failedWords: string[] = [];

	/** 檢查每個預期詞彙是否按順序存在 */
	let bool = b.every(function (value, index, array)
	{
		/** 找到的索引位置 */
		let j: number = -1;
		/** 搜尋起始位置 */
		let ii = i;

		/** 初始化索引 */
		if (i == null)
		{
			i = -1;
		}

		/** 處理陣列類型的匹配目標（多選一） */
		if (Array.isArray(value))
		{
			if (firstOne)
			{
				/** 只取第一個匹配項 */
				value.some(function (bb)
				{
					let jj = a.indexOf(bb, ii);

					if ((jj > -1) && (jj > i))
					{
						j = jj;

						return true
					}
				});
			}
			else
			{
				/** 取最接近的匹配項 */
				j = value.reduce(function (aa, bb)
				{
					let jj = a.indexOf(bb, ii);

					if ((jj > -1) && (jj > i))
					{
						if (aa == -1)
						{
							return jj;
						}

						return Math.min(jj, aa)
					}

					return aa;
				}, -1)
			}
		}
		else
		{
			/** 單一字串直接搜尋 */
			j = a.indexOf(value, ii);
		}

		/** 檢查是否找到有效匹配 */
		if ((j > -1) && (j > i))
		{
			i = j;

			return true;
		}
		else
		{
			/** 記錄失敗的詞彙 */
			failedWords.push(Array.isArray(value) ? value.join('/') : value);
			return false;
		}
	});

	/** 若索引仍為 -1 表示無任何匹配 */
	if (i === -1)
	{
		bool = false;
	}

	return {
		matched: bool,
		failedWords,
	};
}

/**
 * 有序匹配
 *
 * 分析後應該要符合以下結果，驗證斷詞結果是否按順序包含指定的詞彙。
 * 適用於測試斷詞器是否正確識別並排序關鍵詞。
 *
 * 此函數採用貪心匹配策略，從左到右依次查找每個預期詞彙，
 * 並確保每個詞彙出現在陣列中的位置是遞增的。
 *
 * @example
 * // 基本用法 / Basic usage
 * const result = ['胡锦涛', '出席', 'APEC', '领导人', '会议', '后', '回京'];
 * lazyMatch(result, ['会议', '回京']); // true
 *
 * @example
 * // 多選一用法 / Multiple choices
 * const result = ['在', '這裡', '有', '兩具', '自動', '人偶', '隨侍', '在', '側', '的', '烏列爾'];
 * lazyMatch(result, [['會議', '议'], '回京']); // 支援混合陣列
 *
 * @example
 * // 使用 notThrowError 選項 / Using notThrowError option
 * const result = lazyMatch(['a', 'b'], ['c'], { notThrowError: true });
 * // result: { matched: false, failedWords: ['c'] }
 *
 * @see lazyMatch002 - 用於多組結果的匹配
 * @see lazyMatchNot - 用於反向匹配（不應包含）
 * @see _lazyMatchCore - 核心函數，回傳失敗詞彙
 * @throws {AssertionError} 當匹配失敗時拋出
 *
 * @param {string[]} a - 斷詞結果陣列
 * @param {string[] | (string | string[])[]} b - 預期包含的詞彙（支援陣列表示多選一）
 * @param {IOptionsLazyMatch} [options={}] - 匹配選項
 * @returns {boolean | ILazyMatchCoreResult} 是否匹配成功，或完整結果物件
 */
export function lazyMatch(a: string[], b: string[] | (string | string[])[], options: IOptionsLazyMatch = {})
{
	const { inspectFn, notThrowError } = _handleLazyMatchOptions(options);

	const result = _lazyMatchCore(a, b, options);

	/** 如果 notThrowError 為 true，直接回傳結果物件 */
	if (notThrowError)
	{
		return result;
	}

	/** 匹配失敗時拋出錯誤 */
	!result.matched && fail(`expected ${inspectFn(a)} to have includes ordered members ${inspectFn(b)}`);

	return result.matched;
}

/**
 * 多選匹配
 *
 * 分析後應該要符合以下其中一個結果。
 * 適用於測試同一句子的多種可能斷詞結果。
 *
 * 此函數會逐一嘗試每組預期結果，直到找到匹配為止。
 * 如果所有組合都不匹配，則拋出錯誤。
 *
 * @example
 * // 基本用法 / Basic usage
 * const result = ['在', '這裡', '有', '兩具', '自動', '人偶', '隨侍', '在', '側', '的', '烏列爾'];
 * lazyMatch002(result, [
 *   ['兩具', '自動', '人偶', '隨侍'],
 *   ['兩具', '自動人偶', '隨侍']
 * ]); // true - 兩種組合都接受
 *
 * @see lazyMatch - 用於單一結果的匹配
 * @see lazyMatchNot - 用於反向匹配
 * @throws {AssertionError} 當所有組合都不匹配時拋出
 *
 * @param {string[]} a - 斷詞結果陣列
 * @param {Parameters<typeof lazyMatch>['1'][]} b_arr - 多組預期結果陣列
 * @param {IOptionsLazyMatch} [options={}] - 匹配選項
 */
export function lazyMatch002(a: string[], b_arr: Parameters<typeof lazyMatch>['1'][], options: IOptionsLazyMatch = {})
{
	/** 匹配結果 */
	let bool: boolean;

	options = _handleLazyMatchOptions(options);
	let result: ILazyMatchCoreResult;
	let entryIndex = -1;

	/** 逐一嘗試每組預期結果 */
	for (let b of b_arr)
	{
		result = _lazyMatchCore(a, b, options);

		/** 處理新的回傳類型 */
		bool = result.matched;
		entryIndex++;

		/** 找到匹配即停止 */
		if (bool)
		{
			break;
		}
	}

	/** 如果 notThrowError 為 true，直接回傳結果物件 */
	if (options.notThrowError)
	{
		let entryMatched: Parameters<typeof lazyMatch>['1'];
		if (bool)
		{
			entryMatched = entryIndex >= 0 && b_arr[entryIndex]
		}
		else
		{
			entryIndex = -1;
		}

		return {
			...result,
			entryIndex,
			entryMatched,
		} as ILazyMatchArrayResult;
	}

	/** 所有組合都不匹配時拋出錯誤 */
	!bool && fail(`expected ${options.inspectFn(a)} to have includes one of ordered members in ${options.inspectFn(b_arr)}`);

	return bool;
}

/**
 * 同義詞匹配核心函數
 *
 * 驗證同義詞轉換後的字串是否包含預期的詞彙，並回傳匹配結果與失敗詞彙。
 * 此函數為 lazyMatchSynonym001 的核心實作，支援 notThrowError 選項。
 *
 * @param {string} a - 轉換後的字串
 * @param {(string | string[])[]} b_arr - 預期包含的詞彙
 * @param {IOptionsLazyMatch} [options={}] - 匹配選項
 * @returns {ILazyMatchCoreResult} 匹配結果與失敗詞彙
 */
export function _lazyMatchSynonym001Core(a: string, b_arr: (string | string[])[], options: IOptionsLazyMatch = {}): ILazyMatchCoreResult
{
	/** 當前搜尋位置 */
	let i: number = undefined;

	/** 失敗詞彙清單 */
	const failedWords: string[] = [];

	/** 檢查每個預期詞彙是否存在 */
	let bool = b_arr.every(function (bb)
	{
		/** 搜尋起始位置 */
		let ii = i;

		/** 初始化位置 */
		if (i == null)
		{
			i = -1;
		}

		/** 找到的索引位置 */
		let j: number = -1;

		/** 記錄當前匹配的詞彙 */
		let matchedWord: string = null;

		/** 處理陣列類型的匹配目標 */
		if (Array.isArray(bb))
		{
			bb.some(v =>
			{
				let jj = a.indexOf(v, ii);

				if (jj > -1)
				{
					j = jj;
					matchedWord = v;

					return true;
				}
			})
		}
		else
		{
			/** 單一字串直接搜尋 */
			j = a.indexOf(bb, ii);
			matchedWord = bb;
		}

		/** 檢查是否找到有效匹配 */
		if ((j > -1) && (j >= i))
		{
			/** 更新位置，跳過已匹配的詞彙長度 */
			i = j + (matchedWord?.length || 0);

			return true;
		}
		else
		{
			/** 記錄失敗的詞彙 */
			failedWords.push(Array.isArray(bb) ? bb.join('/') : bb);
			return false;
		}
	});

	/** 若位置仍為 -1 表示無任何匹配 */
	if (i === -1)
	{
		bool = false;
	}

	return {
		matched: bool,
		failedWords,
	};
}

/**
 * 同義詞匹配
 *
 * 分析轉換後應該要具有以下字詞。
 * 用於驗證同義詞轉換後的字串是否包含預期的詞彙。
 *
 * 與 lazyMatch 不同，此函數操作於字串而非陣列，
 * 並且在匹配時會跳過已匹配的詞彙長度（基於字元位置而非陣列索引）。
 *
 * @example
 * // 基本用法
 * const transformed = '大家干的好'; // 原始: '大家幹的好'
 * lazyMatchSynonym001(transformed, ['幹']); // true
 *
 * @example
 * // 多選一用法 / Multiple choices
 * lazyMatchSynonym001('大家干的好', [['幹', '干']]); // true - 兩者皆可
 *
 * @example
 * // 使用 notThrowError 選項 / Using notThrowError option
 * const result = lazyMatchSynonym001('abc', ['d'], { notThrowError: true });
 * // result: { matched: false, failedWords: ['d'] }
 *
 * @see lazyMatchSynonym001Not - 用於反向匹配（不應包含）
 * @see _lazyMatchSynonym001Core - 核心函數，回傳失敗詞彙
 * @throws {AssertionError} 當匹配失敗時拋出
 *
 * @param {string} a - 轉換後的字串
 * @param {(string | string[])[]} b_arr - 預期包含的詞彙
 * @param {IOptionsLazyMatch} [options={}] - 匹配選項
 * @returns {boolean | ILazyMatchCoreResult} 是否匹配成功，或完整結果物件
 */
export function lazyMatchSynonym001(a: string, b_arr: (string | string[])[], options: IOptionsLazyMatch = {})
{
	const { inspectFn, notThrowError } = _handleLazyMatchOptions(options);

	const result = _lazyMatchSynonym001Core(a, b_arr, options);

	/** 如果 notThrowError 為 true，直接回傳結果物件 */
	if (notThrowError)
	{
		return result;
	}

	/** 匹配失敗時拋出錯誤 */
	!result.matched && fail(`expected ${inspectFn(a)} to have index of ordered members in ${inspectFn(b_arr)}`);

	return result.matched;
}

/**
 * 同義詞反向匹配核心函數
 *
 * 驗證同義詞轉換後的字串不應包含特定的詞彙，並回傳匹配結果與失敗詞彙。
 * 此函數為 lazyMatchSynonym001Not 的核心實作，支援 notThrowError 選項。
 *
 * @param {string} a - 轉換後的字串
 * @param {(string | string[])[]} b_arr - 不應包含的詞彙
 * @param {IOptionsLazyMatch} [options={}] - 匹配選項
 * @returns {ILazyMatchNotCoreResult} 匹配結果與失敗詞彙
 */
export function _lazyMatchSynonym001NotCore(a: string, b_arr: (string | string[])[], options: IOptionsLazyMatch = {}): ILazyMatchNotCoreResult
{
	/** 當前搜尋位置 */
	let i: number = undefined;

	/** 找到不應存在的詞彙清單 */
	const failedWords: string[] = [];

	/** 檢查每個詞彙是否不存在 */
	let bool = b_arr.every(function (bb)
	{
		/** 搜尋起始位置 */
		let ii = i;

		/** 初始化位置 */
		if (i == null)
		{
			i = -1;
		}

		/** 找到的索引位置 */
		let j: number = -1;

		/** 處理陣列類型的匹配目標 */
		if (Array.isArray(bb))
		{
			bb.some(v =>
			{
				let jj = a.indexOf(v, ii);

				if (jj > -1)
				{
					j = jj;

					return true;
				}
			})
		}
		else
		{
			/** 單一字串直接搜尋 */
			j = a.indexOf(bb, ii);
		}

		/** 如果找到匹配，表示測試失敗 */
		if ((j > -1) && (j > i))
		{
			/** 記錄找到不應存在的詞彙 */
			failedWords.push(Array.isArray(bb) ? bb.join('/') : bb);

			return false;
		}
		else
		{
			/** 繼續搜尋下一個位置 */
			i++;
			return true;
		}
	});

	return {
		matched: bool,
		failedWords,
	};
}

/**
 * 同義詞反向匹配
 *
 * 分析轉換後不應該具有以下字詞。
 * 用於驗證同義詞轉換後的字串不應包含特定的詞彙。
 *
 * 此函數是 lazyMatchSynonym001 的反向版本，
 * 用於確保轉換後的字串不包含特定的同義詞。
 *
 * @example
 * // 基本用法 / Basic usage
 * const transformed = '那是里靈魂的世界。';
 * lazyMatchSynonym001Not(transformed, ['裡']); // true - 不應包含 '裡'
 *
 * @example
 * // 多選一用法 / Multiple choices
 * lazyMatchSynonym001Not('那是里靈魂的世界。', [['裡', '里']]); // true - 兩者都不應包含
 *
 * @example
 * // 使用 notThrowError 選項 / Using notThrowError option
 * const result = lazyMatchSynonym001Not('abc', ['a'], { notThrowError: true });
 * // result: { matched: false, failedWords: ['a'] }
 *
 * @see lazyMatchSynonym001 - 用於正向匹配（應該包含）
 * @see _lazyMatchSynonym001NotCore - 核心函數，回傳失敗詞彙
 * @throws {AssertionError} 當找到不應有的詞彙時拋出
 *
 * @param {string} a - 轉換後的字串
 * @param {(string | string[])[]} b_arr - 不應包含的詞彙
 * @param {IOptionsLazyMatch} [options={}] - 匹配選項
 * @returns {boolean | ILazyMatchNotCoreResult} 是否通過測試，或完整結果物件
 */
export function lazyMatchSynonym001Not(a: string, b_arr: (string | string[])[], options: IOptionsLazyMatch = {})
{
	const { inspectFn, notThrowError } = _handleLazyMatchOptions(options);

	const result = _lazyMatchSynonym001NotCore(a, b_arr, options);

	/** 如果 notThrowError 為 true，直接回傳結果物件 */
	if (notThrowError)
	{
		return result;
	}

	/** 匹配成功時拋出錯誤（因為不應該匹配） */
	!result.matched && fail(`expected ${inspectFn(a)} to not have index of ordered members in ${inspectFn(b_arr)}`);

	return result.matched;
}

/**
 * 反向匹配核心函數
 *
 * 驗證斷詞結果不應按順序包含指定的詞彙組合，並回傳匹配結果與失敗詞彙。
 * 此函數為 lazyMatchNot 的核心實作，支援 notThrowError 選項。
 *
 * @param {string[]} a - 斷詞結果陣列
 * @param {string[] | (string | string[])[]} b - 不應包含的詞彙組合
 * @param {IOptionsLazyMatch} [options={}] - 匹配選項
 * @returns {ILazyMatchNotCoreResult} 匹配結果與失敗詞彙
 */
export function _lazyMatchNotCore(a: string[], b: string[] | (string | string[])[], options: IOptionsLazyMatch = {}): ILazyMatchNotCoreResult
{
	/** 當前匹配索引位置 */
	let i: number = null;

	const { firstOne } = _handleLazyMatchOptions(options);

	/** 找到不應存在的詞彙清單 */
	const failedWords: string[] = [];

	/** 檢查每個詞彙是否不存在 */
	let bool = b.every(function (value, index, array)
	{
		/** 找到的索引位置 */
		let j: number = -1;
		/** 搜尋起始位置 */
		let ii = i;

		/** 初始化索引 */
		if (i == null)
		{
			i = -1;
		}

		/** 處理陣列類型的匹配目標 */
		if (Array.isArray(value))
		{
			if (firstOne)
			{
				/** 只取第一個匹配項 */
				value.some(function (bb)
				{
					let jj = a.indexOf(bb, ii);

					if ((jj > -1) && (jj > i))
					{
						j = jj;

						return true
					}
				});
			}
			else
			{
				/** 取最接近的匹配項 */
				j = value.reduce(function (aa, bb)
				{
					let jj = a.indexOf(bb, ii);

					if ((jj > -1) && (jj > i))
					{
						if (aa == -1)
						{
							return jj;
						}

						return Math.min(jj, aa)
					}

					return aa;
				}, -1)
			}
		}
		else
		{
			/** 單一字串直接搜尋 */
			j = a.indexOf(value, ii);
		}

		/** 如果找到匹配，表示測試失敗 */
		if (j > -1)
		{
			i = j;

			/** 記錄找到不應存在的詞彙 */
			failedWords.push(Array.isArray(value) ? value.join('/') : value);

			return false;
		}
		else
		{
			return true;
		}
	});

	/** 若索引仍為 -1 表示無任何匹配（測試通過） */
	if (i === -1)
	{
		bool = true;
	}

	return {
		matched: bool,
		failedWords,
	};
}

/**
 * 反向匹配
 *
 * 分析後不應該存在符合以下結果。
 * 用於驗證斷詞結果不應按順序包含指定的詞彙組合。
 *
 * 此函數是 lazyMatch 的反向版本，用於確保斷詞結果
 * 不按順序包含指定的詞彙組合。
 *
 * @example
 * // 基本用法
 * const result = ['這', '份', '毫不', '守舊', '的', '率直'];
 * lazyMatchNot(result, ['份', '毫']); // true - 不應按順序出現
 *
 * @example
 * // 多選一用法 / Multiple choices
 * lazyMatchNot(['這', '份', '毫不', '守舊', '的', '率直'], [['份毫', '份', '毫']]); // true
 *
 * @example
 * // 使用 notThrowError 選項 / Using notThrowError option
 * const result = lazyMatchNot(['a', 'b', 'c'], ['a', 'b'], { notThrowError: true });
 * // result: { matched: false, failedWords: ['a', 'b'] }
 *
 * @see lazyMatch - 用於正向匹配（應該包含）
 * @see lazyMatch002 - 用於多組結果的匹配
 * @see _lazyMatchNotCore - 核心函數，回傳失敗詞彙
 * @throws {AssertionError} 當找到不應有的組合時拋出
 *
 * @param {string[]} a - 斷詞結果陣列
 * @param {string[] | (string | string[])[]} b - 不應包含的詞彙組合
 * @param {IOptionsLazyMatch} [options={}] - 匹配選項
 * @returns {boolean | ILazyMatchNotCoreResult} 是否通過測試，或完整結果物件
 */
export function lazyMatchNot(a: string[], b: string[] | (string | string[])[], options: IOptionsLazyMatch = {})
{
	const { inspectFn, notThrowError } = _handleLazyMatchOptions(options);

	const result = _lazyMatchNotCore(a, b, options);

	/** 如果 notThrowError 為 true，直接回傳結果物件 */
	if (notThrowError)
	{
		return result;
	}

	/** 匹配成功時拋出錯誤（因為不應該匹配） */
	!result.matched && fail(`expected ${inspectFn(a)} should not have includes ordered members ${inspectFn(b)}`);

	return result.matched;
}
