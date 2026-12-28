# @novel-segment/stream-loader-core

逐行串流載入底層 (Line Stream Loader Core)：以逐行切割 (Line Splitting) 驅動可讀串流，提供載入串流工廠 (Stream Loader Factory) 與行來源適配 (Line Source Adapter)。

## 特徵

- 載入串流工廠：`createLoadStream`（async）與 `createLoadStreamSync`（sync），建立後即於 `value` 收集已載入資料
- 行來源適配：`ReadableFromSource`（字串內容、同步迭代器）與 `ReadableFromAsyncSource`（`AsyncGenerator`）
- 統一輸入解讀：`ILineInput`（檔案路徑／`Readable`／`AsyncGenerator`）與 `ILineInputSync`（檔案路徑／可同步驅動的行來源）
- `IStreamLineWithValue<T>` 得以 `for await` 逐列迭代；`IStreamLineWithValueSync<T>` 得以 `for...of`
- hook 簽名為 `(line, self, runtime)`；`runtime` 掛載於串流的 `pipeRuntime`，供載入完成後取用

## 安裝 (Install)

```bash
yarn add @novel-segment/stream-loader-core
yarn-tool add @novel-segment/stream-loader-core
yt add @novel-segment/stream-loader-core
```

## 使用 (Usage)

```ts
import { createLoadStream, createLoadStreamSync, ReadableFromSource } from '@novel-segment/stream-loader-core';

// async：以完成回呼或 for await 取得資料
const stream = createLoadStream<string[]>('./dict.txt', {
	mapper(line, self, runtime)
	{
		return line.trim();
	},
});

for await (const row of stream)
{
	// ...
}

// sync：建立時即完成載入，value 已就緒
const syncStream = createLoadStreamSync<string[]>('./dict.txt');
console.log(syncStream.value);

// 非檔案來源
createLoadStream<string[]>(new ReadableFromSource(['a', 'b']));
```

## API

### 串流工廠 (Stream Factory)

| 方法 | 回傳 | 說明 |
| --- | --- | --- |
| `createStreamLine(file, fn?, options?)` | `IStreamLine` | 建立逐行串流 |
| `createLoadStream(file, options?)` | `IStreamLineWithValue<T>` | 建立 async 載入串流 |
| `createLoadStreamSync(file, options?)` | `IStreamLineWithValueSync<T>` | 建立 sync 載入串流，建立時即完成載入 |

逐行切割與 Promise 包裝等底層工具（`byLine`、`pipeStreamLine`、`wrapStreamToPromise`）由 `@novel-segment/stream-loader-core/line` 子路徑提供。

### 行來源 (Line Source)

| 類別 | 來源型別 | 說明 |
| --- | --- | --- |
| `ReadableFromSource` | `ILineSource` | 字串代表整份內容；可迭代物件與迭代器的每個項目各代表一列 |
| `ReadableFromAsyncSource` | `IAsyncLineSource` | 非同步可迭代物件與非同步迭代器（例如 `AsyncGenerator`） |

兩者皆可直接作為載入方法的入參。`ReadableFromAsyncSource` 無法同步驅動，誤用於 sync 方法會拋出 `TypeError`。

### 型別 (Types)

| 型別 | 說明 |
| --- | --- |
| `ILineInput` | async 載入入參：檔案路徑／`Readable`／`AsyncGenerator` |
| `ILineInputSync` | sync 載入入參：檔案路徑／可同步驅動的行來源 |
| `IStreamLineWithValue<T>` | 帶 `value` 的逐行串流，可 `for await` |
| `IStreamLineWithValueSync<T>` | 同上且可 `for...of` |
| `ICallback<T>` | 完成回呼 `(err, data, stream)` |
| `IRuntime` | 單次載入的共享執行期狀態 |

## 相關套件

- [`@novel-segment/dict-loader-core`](../dict-loader-core) — 建構於本套件之上的字典載入器
