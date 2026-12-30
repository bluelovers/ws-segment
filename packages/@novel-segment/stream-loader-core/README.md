# @novel-segment/stream-loader-core

逐行串流載入底層 (Line Stream Loader Core)：以逐行切割 (Line Splitting) 驅動可讀串流，提供載入串流工廠 (Stream Loader Factory)、行來源適配 (Line Source Adapter) 與有界保留 (Bounded Retention)。

## 特徵

- 載入串流工廠：`createLoadStream`（async）與 `createLoadStreamSync`（sync），建立後即於 `value` 收集已載入資料
- 可注入的行串流工廠：`createLoadStreamBy(source, options, fnCreateStreamLine)`，以自訂工廠替換逐列處理管線
- 有界保留 (Bounded Retention)：`valueRetention` 使 `value` 有界累積；`LRU` 提供最近使用序 (Least Recently Used) 淘汰，大量內容或長時間存活也不會在記憶體塞滿項目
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
import { createLoadStream, createLoadStreamSync, LRU, ReadableFromSource } from '@novel-segment/stream-loader-core';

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

// 有界保留：value 逾 limit + buffer 時剪裁回 limit，長駐來源不無界增長
const bounded = createLoadStream<string[]>('./dict.txt', { valueRetention: { limit: 10, buffer: 10 } });
console.log(bounded.value); // 僅保留最近 10 列

// 有界 LRU 集合：讀取與寫入皆更新最近使用序
const lru = new LRU<string, string>({ limit: 10, buffer: 10 });
lru.set('key', 'value');
lru.get('key');
```

### 持續讀取日誌 (Tail)

`tail` 與 `@logdna/tail-file` 皆可作為長駐來源串入載入串流，搭配 `valueRetention` 使記憶體有界；兩者皆需自行安裝。

```ts
import { PassThrough } from 'stream';
import { Tail } from 'tail';
import TailFile from '@logdna/tail-file';
import { createLoadStream } from '@novel-segment/stream-loader-core';

const valueRetention = { limit: 10, buffer: 10 };

// tail：以 line 事件寫入中繼串流；follow 為 true 時，檔案被移動或重建後會重新追蹤
const source = new PassThrough();
const tailStream = createLoadStream<string[]>(source, { valueRetention });

const tail = new Tail('./server.log', { follow: true, nLines: 5 });
tail.on('line', line => source.write(`${line}\n`));
// 收尾：tail.unwatch(); source.end();

// @logdna/tail-file：本身即為可讀串流，直接作為載入來源
// startPos 0 自檔首讀取；輪詢會處理重建與截斷
const tailFile = new TailFile('./server.log', { encoding: 'utf8', startPos: 0 });
const tailFileStream = createLoadStream<string[]>(tailFile, { valueRetention });

await tailFile.start();
// 收尾：持續消耗至 await tailFile.quit()，優雅關閉並釋放檔案資源
```

> [!NOTE]
> **檔案閒置 (Idle) 的注意事項**：兩個工具預設皆自檔案結尾 (EOF) 開始追蹤，檔案閒置、沒有新寫入時不會產出任何列，等待新列的程式會一直等不到資料。
> 需要既有內容時，`tail` 以 `nLines`（或 `fromBeginning`）指定起始位置，`@logdna/tail-file` 則以 `startPos: 0`。
> 若日誌可能長期無活動，等待新列的邏輯應設逾時並優雅跳過，而非無限期等待或直接失敗。

## API

### 串流工廠 (Stream Factory)

| 方法 | 回傳 | 說明 |
| --- | --- | --- |
| `createStreamLine(file, fn?, options?)` | `IStreamLine` | 建立逐行串流 |
| `createLoadStream(file, options?)` | `IStreamLineWithValue<T>` | 建立 async 載入串流 |
| `createLoadStreamSync(file, options?)` | `IStreamLineWithValueSync<T>` | 建立 sync 載入串流，建立時即完成載入 |
| `createLoadStreamBy(source, options, fnCreateStreamLine)` | `IStreamLineWithValue<T>` | 注入自訂行串流工廠建立載入串流，`createLoadStream` 即為其注入 `createStreamLine` 的形式 |

逐行切割與 Promise 包裝等底層工具（`byLine`、`pipeStreamLine`、`wrapStreamToPromise`）由 `@novel-segment/stream-loader-core/line` 子路徑提供。

### 行來源 (Line Source)

| 類別 | 來源型別 | 說明 |
| --- | --- | --- |
| `ReadableFromSource` | `ILineSource` | 字串代表整份內容；可迭代物件與迭代器的每個項目各代表一列 |
| `ReadableFromAsyncSource` | `IAsyncLineSource` | 非同步可迭代物件與非同步迭代器（例如 `AsyncGenerator`） |

兩者皆可直接作為載入方法的入參。`ReadableFromAsyncSource` 無法同步驅動，誤用於 sync 方法會拋出 `TypeError`。

### 有界保留 (Bounded Retention)

`valueRetention` 選項使 `value` 以有界陣列累積：項目數達 `limit + buffer` 時由最舊一端剪裁回 `limit`。`value` 仍為陣列、累積機制不變，僅由無界變有界；淘汰依加入順序決定。

```ts
const stream = createLoadStream<string[]>('./dict.txt', { valueRetention: { limit: 10, buffer: 10 } });
```

| API | 說明 |
| --- | --- |
| `new LRU<TKey, TValue>(options)` | 有界 LRU 集合：讀取與寫入皆更新最近使用序，達門檻由最久未使用一端淘汰 |
| `lru.get(key)` / `lru.set(key, value)` / `lru.has(key)` / `lru.delete(key)` / `lru.clear()` / `lru.size` | 集合操作；`has` 僅查詢、不更新使用順序 |
| `shouldTrimBounded(size, options)` | 門檻判斷：項目數達 `limit + buffer` 時回傳 `true` |

`LRU` 與 `valueRetention` 共用 `IBoundedOptions` 門檻定義。

### 型別 (Types)

| 型別 | 說明 |
| --- | --- |
| `ILineInput` | async 載入入參：檔案路徑／`Readable`／`AsyncGenerator` |
| `ILineInputSync` | sync 載入入參：檔案路徑／可同步驅動的行來源 |
| `IBoundedOptions` | 有界保留門檻 `limit` + `buffer`，`LRU` 與 `valueRetention` 共用 |
| `IStreamLineWithValue<T>` | 帶 `value` 的逐行串流，可 `for await` |
| `IStreamLineWithValueSync<T>` | 同上且可 `for...of` |
| `ICallback<T>` | 完成回呼 `(err, data, stream)` |
| `IRuntime` | 單次載入的共享執行期狀態 |

## 相關套件

- [`@novel-segment/dict-loader-core`](../dict-loader-core) — 建構於本套件之上的字典載入器
