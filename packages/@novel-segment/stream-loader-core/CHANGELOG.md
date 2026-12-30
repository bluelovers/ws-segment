# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.0.3](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@2.0.2...@novel-segment/stream-loader-core@2.0.3) (2026-12-30)



### 🔖　Miscellaneous

* . ([004dd01](https://github.com/bluelovers/ws-segment/commit/004dd0175d86b20f086b73ec94d3d64a9e8044dd))


## [2.0.2](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@2.0.1...@novel-segment/stream-loader-core@2.0.2) (2026-12-30)



### 📚　Documentation

* **stream-loader-core:** 新增持續讀取日誌 (Tail) 的使用範例與測試 ([1ea4140](https://github.com/bluelovers/ws-segment/commit/1ea41405743d5c5c0808c8ec23fc70f0ce3e5a8f))


## [2.0.1](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@2.0.0...@novel-segment/stream-loader-core@2.0.1) (2026-12-30)



### ✨　Features

* **loader:** 整合有界保留策略至串流與字典載入器 ([7fe8310](https://github.com/bluelovers/ws-segment/commit/7fe83101ca4e6a0c79f2d3e54ee54b8c35dfe277))
* **stream-loader-core:** 新增 LRU 快取機制與相關測試 ([a45115b](https://github.com/bluelovers/ws-segment/commit/a45115bc580f3f7f5bcacac05600158ef55845fa))


### 📦　Code Refactoring

* **stream-loader-core:** 優化有界保留策略的剪裁效能 ([937e81b](https://github.com/bluelovers/ws-segment/commit/937e81b949b8ead4970d826b5048e79ffa5de088))


### 📚　Documentation

* **readme:** 更新載入器與串流核心的說明文件以支援有界保留功能 ([516f452](https://github.com/bluelovers/ws-segment/commit/516f452a5e4c03f3f4cba39a4108e14bbe6bac0a))


### 🚨　Tests

* **dict-loader-core:** 新增範例測試與初始化優化 ([965a2c2](https://github.com/bluelovers/ws-segment/commit/965a2c2e046236d25cacf2714eb21ca712a33824))
* **stream-loader-core:** 擴充串流載入範例測試情境 ([873d0f4](https://github.com/bluelovers/ws-segment/commit/873d0f4789cdcc0206031477887d5d9866ac6812))


### 🛠　Build System

* update build ([be94d71](https://github.com/bluelovers/ws-segment/commit/be94d713dc8f820c4e3116b57b2f7ec9827d3647))


### ♻️　Chores

* **config:** 重新整理套件關鍵字配置 ([24acd0c](https://github.com/bluelovers/ws-segment/commit/24acd0c0655ea7d5f825f9fcfcd5a49750760380))


# [2.0.0](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.33...@novel-segment/stream-loader-core@2.0.0) (2026-12-28)



### ✨　Features

* **core:** 優化型別定義並完善串流載入器模組結構 ([deb7c2c](https://github.com/bluelovers/ws-segment/commit/deb7c2cc53869eda33382ad268f8f085d3fcd2a3))
* **dict-loader:** 新增支援非檔案來源（字串與迭代器）的載入方法 ([5c1272f](https://github.com/bluelovers/ws-segment/commit/5c1272fd26206031b26e9baaa5cf0d72048cd9f9))
* **loader:** 引入執行期物件 (Runtime) 以支援跨行狀態追蹤 ([89dfb42](https://github.com/bluelovers/ws-segment/commit/89dfb428b818c4f652601aac68b3c82eef84421f))
* **stream-loader-core:** 擴充支援非同步行來源 (Async Line Source) ([fdf32f4](https://github.com/bluelovers/ws-segment/commit/fdf32f4a8be6d9fd2b5ac582908ab40198bcbb8b))
* **stream-loader-core:** 重構串流載入邏輯並抽象化建立流程 ([4311122](https://github.com/bluelovers/ws-segment/commit/4311122c232001157abf13916d9cb14dfcfc6dcb))


### 📦　Code Refactoring

* **core:** 統一載入 API 入參並簡化非檔案來源處理流程 ([657d613](https://github.com/bluelovers/ws-segment/commit/657d613f9e88825aecf101d90c82b5ea94efe4ea))
* **core:** 強化同步串流的迭代能力與型別定義 ([3e97976](https://github.com/bluelovers/ws-segment/commit/3e9797679e30b7f2f451101aa425db0191e5d314))
* **stream-loader:** 區分同步與非同步行輸入型別並優化串流處理 ([2b6306d](https://github.com/bluelovers/ws-segment/commit/2b6306d08bcdec36844dab97b274ec1938fc401f))
* **stream-loader-core:** 優化串流型別定義與測試型別安全性 ([07abf24](https://github.com/bluelovers/ws-segment/commit/07abf24de37ec797752a94ac4c2535fe5761581a))
* **stream-loader-core:** 統一同步與非同步載入的輸入解析邏輯 ([c85f5b9](https://github.com/bluelovers/ws-segment/commit/c85f5b9e90bff6a545781140830ba3c7ed1ed251))
* **stream-loader-core:** 使用字串索引存取屬性以規避 TypeScript 型別檢查 ([eeac482](https://github.com/bluelovers/ws-segment/commit/eeac4826bf1ea8d887633ca705215fab443bbc1c))
* **test:** 優化載入方法測試架構並修正串流行為 ([4a0ba9f](https://github.com/bluelovers/ws-segment/commit/4a0ba9f066cfe9c4c66374a66c2d5d71c4d6b7c0))


### 📚　Documentation

* **core:** 更新 dict-loader 與 stream-loader 的文件與套件資訊 ([2c8b2ee](https://github.com/bluelovers/ws-segment/commit/2c8b2eee8f4ece70b4b0c0d6d722bfa5dcce33b3))


### 🚨　Tests

* **stream-loader:** 強化同步串流狀態管理並擴充測試案例 ([eedf2f6](https://github.com/bluelovers/ws-segment/commit/eedf2f626a02c7573c118ca9ca8321bf69144582))
* **stream-loader-core:** 增加同步載入對非同步串流的型別檢查 ([24da37c](https://github.com/bluelovers/ws-segment/commit/24da37c20d6c372e05b1a61ac007ac81067277a7))


### 🛠　Build System

* update build ([959f1be](https://github.com/bluelovers/ws-segment/commit/959f1be223d1bf18ccf57584dc8cc1a3416b82e0))
* update build ([a2fe510](https://github.com/bluelovers/ws-segment/commit/a2fe51076dd15e3dccacca5cf443f95067c89e31))
* update build ([523f35e](https://github.com/bluelovers/ws-segment/commit/523f35e95b58eaa161f7104dd269c20f6bce29f4))
* update build ([1828917](https://github.com/bluelovers/ws-segment/commit/1828917ae6f92233037701ecc5f532c4cd5c7ec9))


### 🔖　Miscellaneous

* . ([2ce6580](https://github.com/bluelovers/ws-segment/commit/2ce6580df2163885747213b300d4d3d8577ecb07))


## [1.0.33](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.32...@novel-segment/stream-loader-core@1.0.33) (2026-11-23)



### 🔖　Miscellaneous

* . ([b6cb7fc](https://github.com/bluelovers/ws-segment/commit/b6cb7fce442bd9a8f5093209bf0f0cb8350d4eef))


## [1.0.32](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.31...@novel-segment/stream-loader-core@1.0.32) (2026-10-14)



### 🔖　Miscellaneous

* . ([2b980c4](https://github.com/bluelovers/ws-segment/commit/2b980c4cc60adbe002bde5385224a20b7f60be9e))



## [1.0.31](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.30...@novel-segment/stream-loader-core@1.0.31) (2026-09-08)



### 📚　Documentation

* **@novel-segment:** 新增中英雙語註解與文件說明 ([cbe09d3](https://github.com/bluelovers/ws-segment/commit/cbe09d32a5a1d73535d9999007d380086c7591ce))
* **novel-segment:** 為 loader 套件添加完整的中英雙語 JSDoc 文檔註釋 ([80335a3](https://github.com/bluelovers/ws-segment/commit/80335a3ed282e150c4da73854375b27a50317794))


### 🛠　Build System

* **@novel-segment/assert:** refactor lazyMatch and add Chinese char conversions ([4d95315](https://github.com/bluelovers/ws-segment/commit/4d95315ddbe73c82306010b08c6cb3aecfc0f845))
* **test:** 全域更新 Jest 配置與測試環境支援 ([1d67399](https://github.com/bluelovers/ws-segment/commit/1d67399deb009b9ca9a8e394112e95c41752c1a4))


### ♻️　Chores

* **config:** 優化 monorepo 工作區配置與 pnpm 管理設定 ([fc3745f](https://github.com/bluelovers/ws-segment/commit/fc3745f10bc7b8da55261ca4e3bcf37ad5ceb89f))



## [1.0.30](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.29...@novel-segment/stream-loader-core@1.0.30) (2024-05-03)



### 🛠　Build System

* update typescript ([d3518d1](https://github.com/bluelovers/ws-segment/commit/d3518d12f74b1087316052b1d904585883c966c7))



## [1.0.29](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.26...@novel-segment/stream-loader-core@1.0.29) (2023-11-23)



### 🐛　Bug Fixes

* **deps:** update deps ([74e9e7e](https://github.com/bluelovers/ws-segment/commit/74e9e7e67c9958042d83f136c374df508a955fab))


### 📌　Dependencies

* update deps ([e4da16e](https://github.com/bluelovers/ws-segment/commit/e4da16e385ddb202a2502bf79694ce4b630d6edb))


### 🔖　Miscellaneous

* . ([3190314](https://github.com/bluelovers/ws-segment/commit/3190314c75a7ee0dc369365533dca4008da13afd))



## [1.0.28](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.26...@novel-segment/stream-loader-core@1.0.28) (2023-11-16)



### 🐛　Bug Fixes

* **deps:** update deps ([74e9e7e](https://github.com/bluelovers/ws-segment/commit/74e9e7e67c9958042d83f136c374df508a955fab))


### 🔖　Miscellaneous

* . ([3190314](https://github.com/bluelovers/ws-segment/commit/3190314c75a7ee0dc369365533dca4008da13afd))



## [1.0.27](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.26...@novel-segment/stream-loader-core@1.0.27) (2023-11-16)



### 🐛　Bug Fixes

* **deps:** update deps ([74e9e7e](https://github.com/bluelovers/ws-segment/commit/74e9e7e67c9958042d83f136c374df508a955fab))



## [1.0.26](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.25...@novel-segment/stream-loader-core@1.0.26) (2023-10-06)



### 🔖　Miscellaneous

* . ([dbff0a5](https://github.com/bluelovers/ws-segment/commit/dbff0a57fa8c30afd54c1193b888cbbb4a397aa2))



## [1.0.25](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.24...@novel-segment/stream-loader-core@1.0.25) (2023-09-30)

**Note:** Version bump only for package @novel-segment/stream-loader-core





## [1.0.24](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.23...@novel-segment/stream-loader-core@1.0.24) (2023-08-08)



### 📌　Dependencies

* update deps ([82f614e](https://github.com/bluelovers/ws-segment/commit/82f614ea5c2acc9cddb53ddd5fcbd7786bbe8259))



## [1.0.23](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.22...@novel-segment/stream-loader-core@1.0.23) (2022-11-21)



### 🔖　Miscellaneous

* . ([5a3765c](https://github.com/bluelovers/ws-segment/commit/5a3765c4213a7de841329239ed631f9d3211ce84))



## [1.0.22](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.21...@novel-segment/stream-loader-core@1.0.22) (2022-10-29)



### 🚨　Tests

* update jest config ([cbce9a2](https://github.com/bluelovers/ws-segment/commit/cbce9a2868e5a0a95fd8f026530c34c9f3930ba0))


### 🔖　Miscellaneous

* . ([d078e0e](https://github.com/bluelovers/ws-segment/commit/d078e0ec7e17cee79115db055e7b145d7b48f400))



## [1.0.21](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.19...@novel-segment/stream-loader-core@1.0.21) (2022-09-13)



### 📌　Dependencies

* update deps ([87dfb1e](https://github.com/bluelovers/ws-segment/commit/87dfb1e8c4e0ef55b975639bc94e113442cb1af7))


### 🔖　Miscellaneous

* . ([6608765](https://github.com/bluelovers/ws-segment/commit/66087652b3679f0833cc54051ba4889f8f909383))
* . ([804af3b](https://github.com/bluelovers/ws-segment/commit/804af3bcd7dbcef46217447be8e9c06ab70674ea))



## [1.0.20](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.19...@novel-segment/stream-loader-core@1.0.20) (2022-09-12)



### 📌　Dependencies

* update deps ([87dfb1e](https://github.com/bluelovers/ws-segment/commit/87dfb1e8c4e0ef55b975639bc94e113442cb1af7))


### 🔖　Miscellaneous

* . ([804af3b](https://github.com/bluelovers/ws-segment/commit/804af3bcd7dbcef46217447be8e9c06ab70674ea))



## [1.0.19](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.18...@novel-segment/stream-loader-core@1.0.19) (2022-05-21)


### ♻️　Chores

* **deps:** update deps ([6eaf7f0](https://github.com/bluelovers/ws-segment/commit/6eaf7f0fb6e8d803b5eb8dbb3e2cd7a1d6b19f52))





## [1.0.18](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.17...@novel-segment/stream-loader-core@1.0.18) (2022-03-28)


### ♻️　Chores

* **deps:** update deps ([53537a5](https://github.com/bluelovers/ws-segment/commit/53537a5c3ddbdc567ab5ac9a74510b16b16b0b9a))





## [1.0.17](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.16...@novel-segment/stream-loader-core@1.0.17) (2021-12-23)


### 🔖　Miscellaneous

* . ([9ffc0f6](https://github.com/bluelovers/ws-segment/commit/9ffc0f69dba4a711c30d37a59e35d78e509f67e3))





## [1.0.16](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.15...@novel-segment/stream-loader-core@1.0.16) (2021-10-26)


### ♻️　Chores

* **deps:** update deps ([291a018](https://github.com/bluelovers/ws-segment/commit/291a01825915b16fbc8c0cdf16b9eddbf68b3c1c))





## [1.0.15](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.14...@novel-segment/stream-loader-core@1.0.15) (2021-08-31)


### ♻️　Chores

* update package.json ([ba2a7c7](https://github.com/bluelovers/ws-segment/commit/ba2a7c71f3c205f43bdb8530f3fd983776fc0511))





## [1.0.14](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.13...@novel-segment/stream-loader-core@1.0.14) (2021-08-21)


### ♻️　Chores

* **deps:** update deps ([0f5ae81](https://github.com/bluelovers/ws-segment/commit/0f5ae8193fd26493a8fa3c6d6327c0c7ea0e08c5))





## [1.0.13](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.12...@novel-segment/stream-loader-core@1.0.13) (2021-08-06)


### 🐛　Bug Fixes

* **typescript:** override ([5c3e4f3](https://github.com/bluelovers/ws-segment/commit/5c3e4f3caa0f54f6d3639473b2db15e3be941664))





## [1.0.12](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.11...@novel-segment/stream-loader-core@1.0.12) (2021-07-09)


### ♻️　Chores

* **deps:** update deps ([fa653c1](https://github.com/bluelovers/ws-segment/commit/fa653c1c9e2c31852cf3c19b79ff3f8e38e9c8b1))





## [1.0.11](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.10...@novel-segment/stream-loader-core@1.0.11) (2021-07-08)


### 🛠　Build System

* update .js ([2b3e07e](https://github.com/bluelovers/ws-segment/commit/2b3e07e9ecf40646ae4266b9e4ccdb71c9327514))





## [1.0.10](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.9...@novel-segment/stream-loader-core@1.0.10) (2021-06-22)


### 📦　Code Refactoring

* use tslib ([343d4b2](https://github.com/bluelovers/ws-segment/commit/343d4b23a23e222b6a4aba1b8e2a196fc7c70073))





## [1.0.9](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.8...@novel-segment/stream-loader-core@1.0.9) (2021-05-17)


### ♻️　Chores

* update deps ([affd25e](https://github.com/bluelovers/ws-segment/commit/affd25eba81eddfc8f5405da7facba2be5ef4fdf))





## [1.0.8](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.7...@novel-segment/stream-loader-core@1.0.8) (2021-02-04)


### ♻️　Chores

* **deps:** update deps ([0bfd505](https://github.com/bluelovers/ws-segment/commit/0bfd50598e513ae11c2648da971fbfa7a1cc19ae))





## [1.0.7](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.6...@novel-segment/stream-loader-core@1.0.7) (2020-08-26)


### ♻️　Chores

* **deps:** update deps ([b5a5ef0](https://github.com/bluelovers/ws-segment/commit/b5a5ef0703eb8f51f8edbd3d4aaae5b5e5d0e22a))





## [1.0.6](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.5...@novel-segment/stream-loader-core@1.0.6) (2020-07-23)


### 📦　Code Refactoring

* fix code ([6251689](https://github.com/bluelovers/ws-segment/commit/6251689193b1e393ae8bc9d8cc951244fad86b78))





## [1.0.5](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.4...@novel-segment/stream-loader-core@1.0.5) (2020-07-01)


### 🔖　Miscellaneous

* . ([b0820f0](https://github.com/bluelovers/ws-segment/commit/b0820f0dc253a0857354bb8774eda397fa959e0e))





## [1.0.4](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.3...@novel-segment/stream-loader-core@1.0.4) (2020-07-01)


### 📦　Code Refactoring

* update source to esm ([bfc98c8](https://github.com/bluelovers/ws-segment/commit/bfc98c849ce0f3c2e305d66fef655dba5ec85942))





## [1.0.3](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.2...@novel-segment/stream-loader-core@1.0.3) (2020-06-06)

**Note:** Version bump only for package @novel-segment/stream-loader-core





## [1.0.2](https://github.com/bluelovers/ws-segment/compare/@novel-segment/stream-loader-core@1.0.1...@novel-segment/stream-loader-core@1.0.2) (2020-05-23)

**Note:** Version bump only for package @novel-segment/stream-loader-core





## 1.0.1 (2020-05-10)


### Features

* update deps ([ed91d1e](https://github.com/bluelovers/ws-segment/commit/ed91d1e81b74370f81938cb163a3a6ccac39c3f2))
