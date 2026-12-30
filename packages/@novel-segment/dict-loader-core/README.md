# @novel-segment/dict-loader-core

字典載入器核心 (Dictionary Loader Core)：以逐行 (Line-based) 方式載入字典檔案，提供解析 (Parse)、過濾 (Filter) 與同步 (Sync)／非同步 (Async) 載入 API。

## 特徵

- 六種載入方法：`load`、`loadSync`、`loadIterableSync`、`loadIterableAsync`、`loadStream`、`loadStreamSync`
- 生成器 (Generator) 與串流 (Stream) 逐列交付，可直接以 `for...of`、`for await` 迭代
- hook 簽名為 `(line, self, runtime)`；`runtime` 於單次載入的各 hook 間共享，供續行 (Continuation) 判斷累積跨行狀態
- 泛型 `TRuntime` 約束 hook 收到的 `runtime` 型別
- 多種輸入來源：檔案路徑、任一 `Readable`、`AsyncGenerator`；sync 方法僅接受可同步驅動的來源
- `valueRetention` 使 `value` 有界累積，長時間載入或大量內容也不會在記憶體塞滿項目

## 安裝 (Install)

```bash
yarn add @novel-segment/dict-loader-core
yarn-tool add @novel-segment/dict-loader-core
yt add @novel-segment/dict-loader-core
```

## 使用 (Usage)

### 建立載入器

```ts
import { LoaderClass } from '@novel-segment/dict-loader-core';

const loader = LoaderClass.create<string[], string>();

const rows = await loader.load('./dict.txt');
```

### 逐列處理

```ts
// sync 生成器
for (const row of loader.loadIterableSync('./dict.txt'))
{
	// ...
}

// async 生成器
for await (const row of loader.loadIterableAsync('./dict.txt'))
{
	// ...
}

// sync 串流：建立時即完成載入，直接以 for...of 取值
for (const row of loader.loadStreamSync('./dict.txt'))
{
	// ...
}

// async 串流：以 for await 或完成回呼取值
for await (const row of loader.loadStream('./dict.txt'))
{
	// ...
}

loader.loadStream('./dict.txt', {}, (err, rows) =>
{
	// ...
});
```

### 非檔案來源

```ts
import { createReadStream } from 'fs';
import { ReadableFromSource } from '@novel-segment/stream-loader-core/line';

// AsyncGenerator 可直接作為入參
async function* lines()
{
	yield 'a';
	yield 'b';
}

await loader.load(lines());

// 一般可讀串流可直接傳入
await loader.load(createReadStream('./dict.txt'));

// 同步行來源須先包裝為行來源串流
loader.loadSync(new ReadableFromSource(['a', 'b']));
```

### 有界保留

```ts
// value 逾 limit + buffer 時由最舊一端剪裁回 limit，僅保留最近的項目
const recent = await loader.load('./dict.txt', { valueRetention: { limit: 10, buffer: 10 } });
```

### 與 ndjson-readablestream 串接

需另行安裝 `ndjson-readablestream`。NDJSON 以換行分隔、且其 web 解讀以位元組為單位，故輸出須補換行並轉為 `Buffer`。

```ts
import { Readable, Transform } from 'stream';
import readNDJSONStream from 'ndjson-readablestream';

// 串接為 ndjson-readablestream：逐列序列化為 JSON，補上 NDJSON 所需的換行
const stream = loader.loadStream('./dict.txt', {
	mapper(line)
	{
		return `${JSON.stringify({ line })}\n`;
	},
});

// 字串列轉為位元組
const bytes = stream.pipe(new Transform({
	transform(chunk, _enc, callback)
	{
		callback(null, Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
	},
}));

// Node 與全域的 ReadableStream 型別定義不同，於邊界轉為全域型別
for await (const obj of readNDJSONStream<{ line: string }>(Readable.toWeb(bytes) as unknown as ReadableStream))
{
	console.log(obj.line);
}

// 從 ndjson-readablestream 串接：以其解析結果作為載入來源
const ndjson = '{"line":"a"}\n{"line":"b"}\n';
const webStream = Readable.toWeb(Readable.from([Buffer.from(ndjson)])) as unknown as ReadableStream;

async function* lines()
{
	for await (const obj of readNDJSONStream<{ line: string }>(webStream))
	{
		yield JSON.stringify(obj);
	}
}

await loader.load(lines());
```

## API

### `LoaderClass.create<T, R, TRuntime>(options?)`

建立載入器實例；實例本身不含跨次載入的可變狀態，可重複使用。

### 選項 (Options)

| 選項 | 簽名 | 說明 |
| --- | --- | --- |
| `parseLine` | `(input, oldFn, self, runtime) => R` | 自訂行解析；`oldFn` 為預設解析函式 |
| `mapper` | `(line, self, runtime)` | 解析後逐行轉換 |
| `filter` | `(line, self, runtime)` | 解析前過濾；回傳 `undefined`／`null` 可跳過該行 |
| `runtime` | `TRuntime` | 注入本次載入的共享執行期狀態 |
| `valueRetention` | `IBoundedOptions` | `value` 保留策略：達 `limit + buffer` 時由最舊一端剪裁回 `limit` |

`parseLine` 回傳 `undefined` 時該行不單獨成組，可併入目前群組，用以處理續行。

### 載入方法

| 方法 | 回傳 | 迭代方式 |
| --- | --- | --- |
| `load(file, options?)` | `Promise<T>` | — |
| `loadSync(file, options?)` | `T` | — |
| `loadIterableSync(file, options?)` | `Generator<TRow>` | `for...of` |
| `loadIterableAsync(file, options?)` | `AsyncGenerator<TRow>` | `for await` |
| `loadStream(file, options?, callback?)` | `IStreamLineWithValue<T>` | `for await` |
| `loadStreamSync(file, options?, callback?)` | `IStreamLineWithValueSync<T>` | `for...of` |

`file` 型別：async 方法為 `ILineInput`（檔案路徑／`Readable`／`AsyncGenerator`），sync 方法為 `ILineInputSync`（檔案路徑／可同步驅動的行來源串流）。

## 相關套件

- [`@novel-segment/stream-loader-core`](../stream-loader-core) — 逐行串流 (Line Stream) 底層：`ReadableFromSource`、`ReadableFromAsyncSource`、載入串流工廠與有界保留 (`LRU` / `valueRetention`)
