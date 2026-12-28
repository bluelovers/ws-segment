/**
 * 分詞 API 伺服器 (Segmentation API Server)
 *
 * 以 express 提供斷詞與簡繁轉換的 HTTP 介面：
 * `/conv` 為轉換端點，其餘路徑皆由分詞端點處理。
 */
import express from 'express';
import cors from 'cors';
import {
	default as core,
	NextFunction,
	Request,
	Response,
	Express,
	RequestHandlerParams,
} from 'express-serve-static-core';
import Segment, { IOptionsDoSegment } from 'novel-segment/lib/segment/core';
import { useModules } from 'novel-segment/lib/segment/methods/useModules2';
import getDefaultModList from 'novel-segment/lib/mod';
import { parse as url_parse } from 'url';
import { crlf } from 'crlf-normalize';
import { cn2tw_min, tw2cn_min } from '@lazy-cjk/zh-convert/min';

const app = express();
let CACHED_SEGMENT: Segment;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

all_method(app, '/conv', app_conv);
all_method(app, '*', app_segment);

export default app

/**
 * 分詞端點 (Segmentation Endpoint)：接受 input、options、nocache、debug 參數並回傳斷詞結果
 *
 * 陣列輸入逐項分詞後一次回傳；缺少有效輸入時以 400 回應。
 *
 * @param req - HTTP 請求（query 與 body 合併後的參數）
 * @param res - HTTP 回應
 * @param next - 下一個中間件
 */
async function app_segment(req: Request, res: Response, next: NextFunction)
{
	let rq = get_query<{
		input: string | (string | Buffer)[],
		options: IOptionsDoSegment,
		nocache: boolean,
		debug: boolean,
	}>(req);

	res.set({
		//'Access-Control-Allow-Origin': '*',
		'Content-Type': 'application/json',
	});

	const timestamp = Date.now();

	let error: Error;

	if (rq.input && rq.input.length)
	{
		/** 標準化輸入為陣列形式 */
		rq.input = handle_input(rq.input).input;

		if (Array.isArray(rq.input))
		{
			rq.options = rq.options || {};

			try
			{
				const results = rq.input.map(line =>
				{

					if (typeof line !== 'string')
					{
						line = Buffer.from(line).toString();
					}

					return doSegment(line, rq.options)
				});

				if (!rq.nocache && !rq.debug)
				{
					/** 非除錯模式允許中間層快取結果一小時 */
					res.set({
						'Cache-Control': 'public, max-age=3600000',
					});
				}

				const json = {
					code: 1,
					count: results.length,
					timestamp,
					time: Date.now() - timestamp,
					results,
					options: rq.options,
				};

				if (rq.debug)
				{
					/** 除錯模式於回應附帶請求細節以便排查 */
					// @ts-ignore
					json.request = {
						rq,
						params: req.params,
						query: req.query,
						body: req.body,
						baseUrl: req.baseUrl,
						url: req.url,
						query2: url_parse(req.url, true).query,
					};
				}

				res.status(200).json(json);

				return;
			}
			catch (e)
			{
				error = e;

				/** 分詞失敗時以 500 回傳錯誤訊息與請求參數 */
				res.status(500).json({
					code: 0,
					error: true,
					timestamp,
					message: error.message,
					request: rq,
				});

				return;
			}
		}
	}

	if (!rq.nocache)
	{
		res.set({
			'Cache-Control': 'public, max-age=10000',
		});
	}

	/** 缺少有效輸入時回應參數錯誤 */
	res.status(400).json({
		code: 0,
		error: true,
		timestamp,
		message: '參數錯誤',
		request: rq,
	});
}

/**
 * 簡繁轉換端點 (Conversion Endpoint)：先以簡化模式分詞，再依 tw2cn 選項轉換輸出
 *
 * @param req - HTTP 請求（query 與 body 合併後的參數）
 * @param res - HTTP 回應
 * @param next - 下一個中間件
 */
async function app_conv(req: Request, res: Response, next: NextFunction)
{
	let rq = get_query<{
		input: string | (string | Buffer)[],
		options: {
			tw2cn?: boolean,
		}
		nocache: boolean,
		debug: boolean,
	}>(req, {
		options: {},
	});

	const timestamp = Date.now();

	let error: Error;

	try
	{
		const { input, empty } = handle_input(rq.input);
		delete rq.input;

		const { tw2cn } = rq.options;

		/** 依 tw2cn 選項決定轉換方向：真轉簡或簡轉真 */
		const results = input_map(input, (input) =>
		{
			let text = doSegment(input, {
				simple: true,
			}).join('');

			return tw2cn ? tw2cn_min(text) : cn2tw_min(text)
		});

		if (!rq.nocache && !rq.debug)
		{
			res.set({
				'Cache-Control': 'public, max-age=3600000',
			});
		}

		const json = {
			code: 1,
			count: results.length,
			timestamp,
			time: Date.now() - timestamp,
			results,
		};

		res.status(200).json(json);

		return;
	}
	catch (e)
	{
		if (!rq.nocache)
		{
			res.set({
				'Cache-Control': 'public, max-age=10000',
			});
		}

		res.status(500).json({
			code: 0,
			error: true,
			timestamp,
			message: e.message,
			request: rq,
		});
	}
}

/**
 * 將輸入統一為陣列形式，並判斷是否為空輸入
 *
 * @param input - 單一字串或字串／Buffer 陣列
 * @returns 標準化後的輸入陣列與空輸入旗標
 */
function handle_input(input: string | (string | Buffer)[])
{
	if (typeof input === 'string')
	{
		input = [input];
	}

	let empty = (input.length === 0 || input.length === 1 && input[0].length === 0);

	return {
		input,
		empty,
	};
}

/**
 * 逐項套用轉換函式，非字串輸入先轉為字串
 *
 * @param input - 字串或 Buffer 陣列
 * @param fn - 套用於每項輸入的轉換函式
 * @returns 轉換結果陣列
 */
function input_map<T>(input: (string | Buffer)[], fn: (input: string) => T): T[]
{
	return input.map(input =>
	{

		if (typeof input !== 'string')
		{
			input = Buffer.from(input).toString();
		}

		return fn(input)
	})
}

/**
 * 建立啟用 autoCjk 與同義詞轉換的 Segment 實例
 */
function createSegment()
{
	return new Segment({
		autoCjk: true,
		optionsDoSegment: {
			convertSynonym: true,
		},
		all_mod: true,
	});
}

/**
 * 取得快取的 Segment 實例；首次呼叫時建立實例、掛載模組並載入字典快取
 */
function getSegment()
{
	if (CACHED_SEGMENT)
	{
		/** 已建立過則直接重用 */
		return CACHED_SEGMENT;
	}

	const DICT = require('./cache/cache.json');

	/** 首次建立：載入字典快取並完成初始化 */
	CACHED_SEGMENT = createSegment();

	useModules(CACHED_SEGMENT as any, getDefaultModList(CACHED_SEGMENT.options.all_mod));

	CACHED_SEGMENT.DICT = DICT;
	CACHED_SEGMENT.inited = true;

	return CACHED_SEGMENT
}

/**
 * 以快取的 Segment 實例執行分詞
 */
function doSegment(text: string, options?: IOptionsDoSegment)
{
	return getSegment().doSegment(text, options)
}

/**
 * 為路由同時註冊 GET 與 POST 兩種方法
 */
function all_method(app: Express, routerPath: string, ...cb: RequestHandlerParams[])
{
	app.get(routerPath, ...cb);
	app.post(routerPath, ...cb);

	return app;
}

/**
 * 合併 URL query 與 body 作為請求參數，未提供值以 init 補底
 */
function get_query<T>(req: Request, init: Partial<T> = {}): T
{
	return Object.assign(init, url_parse(req.url, true).query, req.body);
}
