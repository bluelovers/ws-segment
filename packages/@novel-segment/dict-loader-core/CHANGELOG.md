# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.0.4](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@2.0.3...@novel-segment/dict-loader-core@2.0.4) (2026-12-30)

**Note:** Version bump only for package @novel-segment/dict-loader-core





## [2.0.3](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@2.0.2...@novel-segment/dict-loader-core@2.0.3) (2026-12-30)

**Note:** Version bump only for package @novel-segment/dict-loader-core





## [2.0.2](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@2.0.1...@novel-segment/dict-loader-core@2.0.2) (2026-12-30)



### 📚　Documentation

* **dict-loader-core:** 新增與 ndjson-readablestream 串接的使用範例 ([986489b](https://github.com/bluelovers/ws-segment/commit/986489b1580bf5c2e801a07d36d473c7b3083c5c))


## [2.0.1](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@2.0.0...@novel-segment/dict-loader-core@2.0.1) (2026-12-30)



### ✨　Features

* **loader:** 整合有界保留策略至串流與字典載入器 ([7fe8310](https://github.com/bluelovers/ws-segment/commit/7fe83101ca4e6a0c79f2d3e54ee54b8c35dfe277))


### 📚　Documentation

* **readme:** 更新載入器與串流核心的說明文件以支援有界保留功能 ([516f452](https://github.com/bluelovers/ws-segment/commit/516f452a5e4c03f3f4cba39a4108e14bbe6bac0a))


### 🚨　Tests

* **dict-loader-core:** 新增範例測試與初始化優化 ([965a2c2](https://github.com/bluelovers/ws-segment/commit/965a2c2e046236d25cacf2714eb21ca712a33824))


### 🛠　Build System

* update build ([be94d71](https://github.com/bluelovers/ws-segment/commit/be94d713dc8f820c4e3116b57b2f7ec9827d3647))


### ♻️　Chores

* **config:** 重新整理套件關鍵字配置 ([24acd0c](https://github.com/bluelovers/ws-segment/commit/24acd0c0655ea7d5f825f9fcfcd5a49750760380))


# [2.0.0](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.36...@novel-segment/dict-loader-core@2.0.0) (2026-12-28)



### ✨　Features

* **core:** 新增同步與非同步生成器載入方法 ([783b663](https://github.com/bluelovers/ws-segment/commit/783b663818d51cb743c5e7cdc8352e9464ecf7ec))
* **core:** 優化型別定義並完善串流載入器模組結構 ([deb7c2c](https://github.com/bluelovers/ws-segment/commit/deb7c2cc53869eda33382ad268f8f085d3fcd2a3))
* **dict-loader:** 新增支援非檔案來源（字串與迭代器）的載入方法 ([5c1272f](https://github.com/bluelovers/ws-segment/commit/5c1272fd26206031b26e9baaa5cf0d72048cd9f9))
* **loader:** 引入執行期物件 (Runtime) 以支援跨行狀態追蹤 ([89dfb42](https://github.com/bluelovers/ws-segment/commit/89dfb428b818c4f652601aac68b3c82eef84421f))
* **stream-loader-core:** 擴充支援非同步行來源 (Async Line Source) ([fdf32f4](https://github.com/bluelovers/ws-segment/commit/fdf32f4a8be6d9fd2b5ac582908ab40198bcbb8b))


### 📦　Code Refactoring

* **core:** 統一載入 API 入參並簡化非檔案來源處理流程 ([657d613](https://github.com/bluelovers/ws-segment/commit/657d613f9e88825aecf101d90c82b5ea94efe4ea))
* **core:** 強化同步串流的迭代能力與型別定義 ([3e97976](https://github.com/bluelovers/ws-segment/commit/3e9797679e30b7f2f451101aa425db0191e5d314))
* **dict-loader:** 強化型別定義以支援泛型執行期物件 (Runtime) ([c13175c](https://github.com/bluelovers/ws-segment/commit/c13175c7e3b1e51f6f63260c4cd9108fe10a41cf))
* **stream-loader:** 區分同步與非同步行輸入型別並優化串流處理 ([2b6306d](https://github.com/bluelovers/ws-segment/commit/2b6306d08bcdec36844dab97b274ec1938fc401f))
* **stream-loader-core:** 優化串流型別定義與測試型別安全性 ([07abf24](https://github.com/bluelovers/ws-segment/commit/07abf24de37ec797752a94ac4c2535fe5761581a))
* **test:** 優化載入方法測試架構並修正串流行為 ([4a0ba9f](https://github.com/bluelovers/ws-segment/commit/4a0ba9f066cfe9c4c66374a66c2d5d71c4d6b7c0))


### 📚　Documentation

* **core:** 更新 dict-loader 與 stream-loader 的文件與套件資訊 ([2c8b2ee](https://github.com/bluelovers/ws-segment/commit/2c8b2eee8f4ece70b4b0c0d6d722bfa5dcce33b3))
* **core:** 移除程式碼註解中的英文翻譯 ([3d59306](https://github.com/bluelovers/ws-segment/commit/3d59306a53dcf039fb8a6a6ac9c3083314e63851))


### 🚨　Tests

* **dict-loader-core:** 更新測試輔助函式以支援同步串流來源 ([8bd79dc](https://github.com/bluelovers/ws-segment/commit/8bd79dceaee1bd0a4b1be07897ab78b2e184bf9a))
* **dict-loader-core:** 修正測試程式碼中的型別斷言問題 ([d0f10b0](https://github.com/bluelovers/ws-segment/commit/d0f10b0cfb0ee5cc504be202fce43a48f3937c2e))
* **dict-loader-core:** 驗證提供回呼時的迭代器行為 ([de47b2b](https://github.com/bluelovers/ws-segment/commit/de47b2b9695e36eec429b15a59b2fe9ad2255c98))
* **dict-loader-core:** 優化測試效能並減少重複檔案讀取 ([08157d7](https://github.com/bluelovers/ws-segment/commit/08157d77e69e924bfe97c8b218290d54fb7cc069))
* **dict-loader-core:** 新增載入方法完整測試案例 ([4d7fbaa](https://github.com/bluelovers/ws-segment/commit/4d7fbaa16d65539490c95b592e32d9eb22076798))
* **stream-loader:** 強化同步串流狀態管理並擴充測試案例 ([eedf2f6](https://github.com/bluelovers/ws-segment/commit/eedf2f626a02c7573c118ca9ca8321bf69144582))
* **stream-loader-core:** 增加同步載入對非同步串流的型別檢查 ([24da37c](https://github.com/bluelovers/ws-segment/commit/24da37c20d6c372e05b1a61ac007ac81067277a7))


### 🛠　Build System

* update build ([a2fe510](https://github.com/bluelovers/ws-segment/commit/a2fe51076dd15e3dccacca5cf443f95067c89e31))
* update build ([1828917](https://github.com/bluelovers/ws-segment/commit/1828917ae6f92233037701ecc5f532c4cd5c7ec9))


### 🔖　Miscellaneous

* . ([2ce6580](https://github.com/bluelovers/ws-segment/commit/2ce6580df2163885747213b300d4d3d8577ecb07))


## [1.0.36](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.35...@novel-segment/dict-loader-core@1.0.36) (2026-12-09)



### 📦　Code Refactoring

* **core:** 優化 TypeScript 導入方式與調整編譯配置 ([f0f6705](https://github.com/bluelovers/ws-segment/commit/f0f67054ae7c01ef154fbeffdab08b191882bbae))


### 🔖　Miscellaneous

* . ([a5c4520](https://github.com/bluelovers/ws-segment/commit/a5c45208dd6a3c0c25d21d227694469be4a45269))


## [1.0.35](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.34...@novel-segment/dict-loader-core@1.0.35) (2026-11-23)



### 🔖　Miscellaneous

* . ([b6cb7fc](https://github.com/bluelovers/ws-segment/commit/b6cb7fce442bd9a8f5093209bf0f0cb8350d4eef))


## [1.0.34](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.33...@novel-segment/dict-loader-core@1.0.34) (2026-10-14)

**Note:** Version bump only for package @novel-segment/dict-loader-core





## [1.0.33](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.32...@novel-segment/dict-loader-core@1.0.33) (2026-10-14)



### 📌　Dependencies

* update deps ([7d237b2](https://github.com/bluelovers/ws-segment/commit/7d237b2eda0254cdbd31245604e78ee80d9b67d8))



## [1.0.32](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.31...@novel-segment/dict-loader-core@1.0.32) (2026-09-08)



### 📚　Documentation

* **@novel-segment:** 新增中英雙語註解與文件說明 ([cbe09d3](https://github.com/bluelovers/ws-segment/commit/cbe09d32a5a1d73535d9999007d380086c7591ce))
* **novel-segment:** 為 loader 套件添加完整的中英雙語 JSDoc 文檔註釋 ([80335a3](https://github.com/bluelovers/ws-segment/commit/80335a3ed282e150c4da73854375b27a50317794))


### 🛠　Build System

* **@novel-segment/assert:** refactor lazyMatch and add Chinese char conversions ([4d95315](https://github.com/bluelovers/ws-segment/commit/4d95315ddbe73c82306010b08c6cb3aecfc0f845))
* **test:** 全域更新 Jest 配置與測試環境支援 ([1d67399](https://github.com/bluelovers/ws-segment/commit/1d67399deb009b9ca9a8e394112e95c41752c1a4))


### ♻️　Chores

* **config:** 優化 monorepo 工作區配置與 pnpm 管理設定 ([fc3745f](https://github.com/bluelovers/ws-segment/commit/fc3745f10bc7b8da55261ca4e3bcf37ad5ceb89f))



## [1.0.31](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.30...@novel-segment/dict-loader-core@1.0.31) (2024-05-03)



### 🔖　Miscellaneous

* . ([8da1fc8](https://github.com/bluelovers/ws-segment/commit/8da1fc857e9ca7beb3c0becf4128ed5dac48a2be))



## [1.0.30](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.29...@novel-segment/dict-loader-core@1.0.30) (2023-10-06)



### 🔖　Miscellaneous

* . ([dbff0a5](https://github.com/bluelovers/ws-segment/commit/dbff0a57fa8c30afd54c1193b888cbbb4a397aa2))



## [1.0.29](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.28...@novel-segment/dict-loader-core@1.0.29) (2023-09-30)

**Note:** Version bump only for package @novel-segment/dict-loader-core





## [1.0.28](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.27...@novel-segment/dict-loader-core@1.0.28) (2023-08-08)



### 🛠　Build System

* update build ([8bd3608](https://github.com/bluelovers/ws-segment/commit/8bd360826239515d606f706097a540990d757875))


### 📌　Dependencies

* update deps ([82f614e](https://github.com/bluelovers/ws-segment/commit/82f614ea5c2acc9cddb53ddd5fcbd7786bbe8259))



## [1.0.27](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.25...@novel-segment/dict-loader-core@1.0.27) (2022-12-31)



### 🔖　Miscellaneous

* . ([bfb0ea0](https://github.com/bluelovers/ws-segment/commit/bfb0ea03e19dab3229aad4f8c33be5ee7bae3b73))
* . ([b33a7eb](https://github.com/bluelovers/ws-segment/commit/b33a7eb7cb29e052a3bade01a0d7b0d2c0480315))



## [1.0.26](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.25...@novel-segment/dict-loader-core@1.0.26) (2022-12-31)



### 🔖　Miscellaneous

* . ([b33a7eb](https://github.com/bluelovers/ws-segment/commit/b33a7eb7cb29e052a3bade01a0d7b0d2c0480315))



## [1.0.25](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.23...@novel-segment/dict-loader-core@1.0.25) (2022-11-20)



### 📌　Dependencies

* update deps ([ef6774c](https://github.com/bluelovers/ws-segment/commit/ef6774cec7a8826c389afa65ac15fb832e61d18f))


### 🔖　Miscellaneous

* . ([7159fa4](https://github.com/bluelovers/ws-segment/commit/7159fa47053e6c4a8bc428d2cdb17f30ddc8a7fe))



## [1.0.24](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.23...@novel-segment/dict-loader-core@1.0.24) (2022-11-20)



### 📌　Dependencies

* update deps ([ef6774c](https://github.com/bluelovers/ws-segment/commit/ef6774cec7a8826c389afa65ac15fb832e61d18f))



## [1.0.23](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.18...@novel-segment/dict-loader-core@1.0.23) (2022-10-29)



### 🐛　Bug Fixes

* 不明原因導致 lerna 無法成功在 yarn run 內執行 ([1535082](https://github.com/bluelovers/ws-segment/commit/1535082de91806f84be946c2597b57ab5af8ab78))


### 📌　Dependencies

* update deps ([95a7d58](https://github.com/bluelovers/ws-segment/commit/95a7d583596b6cb0ecd1c0322258205b9a12af51))
* update deps ([c1ca140](https://github.com/bluelovers/ws-segment/commit/c1ca140395f246f9c3f10823daed634fb09857cb))


### 🔖　Miscellaneous

* . ([d078e0e](https://github.com/bluelovers/ws-segment/commit/d078e0ec7e17cee79115db055e7b145d7b48f400))
* . ([51df182](https://github.com/bluelovers/ws-segment/commit/51df182715ea4b4242b4cf96fdebfabbe679b99c))



## [1.0.22](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.18...@novel-segment/dict-loader-core@1.0.22) (2022-10-29)



### 🐛　Bug Fixes

* 不明原因導致 lerna 無法成功在 yarn run 內執行 ([1535082](https://github.com/bluelovers/ws-segment/commit/1535082de91806f84be946c2597b57ab5af8ab78))


### 📌　Dependencies

* update deps ([95a7d58](https://github.com/bluelovers/ws-segment/commit/95a7d583596b6cb0ecd1c0322258205b9a12af51))
* update deps ([c1ca140](https://github.com/bluelovers/ws-segment/commit/c1ca140395f246f9c3f10823daed634fb09857cb))


### 🔖　Miscellaneous

* . ([51df182](https://github.com/bluelovers/ws-segment/commit/51df182715ea4b4242b4cf96fdebfabbe679b99c))



## [1.0.21](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.18...@novel-segment/dict-loader-core@1.0.21) (2022-10-29)



### 🐛　Bug Fixes

* 不明原因導致 lerna 無法成功在 yarn run 內執行 ([1535082](https://github.com/bluelovers/ws-segment/commit/1535082de91806f84be946c2597b57ab5af8ab78))


### 📌　Dependencies

* update deps ([95a7d58](https://github.com/bluelovers/ws-segment/commit/95a7d583596b6cb0ecd1c0322258205b9a12af51))
* update deps ([c1ca140](https://github.com/bluelovers/ws-segment/commit/c1ca140395f246f9c3f10823daed634fb09857cb))



## [1.0.20](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.18...@novel-segment/dict-loader-core@1.0.20) (2022-10-29)



### 📌　Dependencies

* update deps ([95a7d58](https://github.com/bluelovers/ws-segment/commit/95a7d583596b6cb0ecd1c0322258205b9a12af51))
* update deps ([c1ca140](https://github.com/bluelovers/ws-segment/commit/c1ca140395f246f9c3f10823daed634fb09857cb))



## [1.0.19](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.18...@novel-segment/dict-loader-core@1.0.19) (2022-10-29)



### 📌　Dependencies

* update deps ([c1ca140](https://github.com/bluelovers/ws-segment/commit/c1ca140395f246f9c3f10823daed634fb09857cb))



## [1.0.18](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.16...@novel-segment/dict-loader-core@1.0.18) (2022-09-13)



### 📌　Dependencies

* update deps ([87dfb1e](https://github.com/bluelovers/ws-segment/commit/87dfb1e8c4e0ef55b975639bc94e113442cb1af7))


### 🔖　Miscellaneous

* . ([6608765](https://github.com/bluelovers/ws-segment/commit/66087652b3679f0833cc54051ba4889f8f909383))
* . ([804af3b](https://github.com/bluelovers/ws-segment/commit/804af3bcd7dbcef46217447be8e9c06ab70674ea))



## [1.0.17](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.16...@novel-segment/dict-loader-core@1.0.17) (2022-09-12)



### 📌　Dependencies

* update deps ([87dfb1e](https://github.com/bluelovers/ws-segment/commit/87dfb1e8c4e0ef55b975639bc94e113442cb1af7))


### 🔖　Miscellaneous

* . ([804af3b](https://github.com/bluelovers/ws-segment/commit/804af3bcd7dbcef46217447be8e9c06ab70674ea))



## [1.0.16](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.15...@novel-segment/dict-loader-core@1.0.16) (2022-05-21)


### ♻️　Chores

* **deps:** update deps ([6eaf7f0](https://github.com/bluelovers/ws-segment/commit/6eaf7f0fb6e8d803b5eb8dbb3e2cd7a1d6b19f52))





## [1.0.15](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.14...@novel-segment/dict-loader-core@1.0.15) (2022-01-24)


### ♻️　Chores

* **deps:** update deps ([c49d116](https://github.com/bluelovers/ws-segment/commit/c49d116e8fa60ef6583937afc9df9b1513ef780e))





## [1.0.14](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.13...@novel-segment/dict-loader-core@1.0.14) (2021-12-23)


### 🔖　Miscellaneous

* . ([9ffc0f6](https://github.com/bluelovers/ws-segment/commit/9ffc0f69dba4a711c30d37a59e35d78e509f67e3))





## [1.0.13](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.12...@novel-segment/dict-loader-core@1.0.13) (2021-08-31)


### ♻️　Chores

* update package.json ([ba2a7c7](https://github.com/bluelovers/ws-segment/commit/ba2a7c71f3c205f43bdb8530f3fd983776fc0511))





## [1.0.12](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.11...@novel-segment/dict-loader-core@1.0.12) (2021-08-21)


### ♻️　Chores

* **deps:** update deps ([0f5ae81](https://github.com/bluelovers/ws-segment/commit/0f5ae8193fd26493a8fa3c6d6327c0c7ea0e08c5))





## [1.0.11](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.10...@novel-segment/dict-loader-core@1.0.11) (2021-07-09)


### ♻️　Chores

* **deps:** update deps ([fa653c1](https://github.com/bluelovers/ws-segment/commit/fa653c1c9e2c31852cf3c19b79ff3f8e38e9c8b1))





## [1.0.10](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.9...@novel-segment/dict-loader-core@1.0.10) (2021-07-08)


### 🛠　Build System

* update .js ([2b3e07e](https://github.com/bluelovers/ws-segment/commit/2b3e07e9ecf40646ae4266b9e4ccdb71c9327514))





## [1.0.9](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.8...@novel-segment/dict-loader-core@1.0.9) (2021-06-22)


### 📦　Code Refactoring

* use tslib ([343d4b2](https://github.com/bluelovers/ws-segment/commit/343d4b23a23e222b6a4aba1b8e2a196fc7c70073))





## [1.0.8](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.7...@novel-segment/dict-loader-core@1.0.8) (2020-07-01)


### 🔖　Miscellaneous

* . ([b0820f0](https://github.com/bluelovers/ws-segment/commit/b0820f0dc253a0857354bb8774eda397fa959e0e))





## [1.0.7](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.6...@novel-segment/dict-loader-core@1.0.7) (2020-07-01)


### 📦　Code Refactoring

* update source to esm ([bfc98c8](https://github.com/bluelovers/ws-segment/commit/bfc98c849ce0f3c2e305d66fef655dba5ec85942))





## [1.0.6](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.5...@novel-segment/dict-loader-core@1.0.6) (2020-06-24)


### ♻️　Chores

* **deps:** update deps ([3a5e2c1](https://github.com/bluelovers/ws-segment/commit/3a5e2c195a7db0e6c99eee6790c71b6f48975947))





## [1.0.5](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.4...@novel-segment/dict-loader-core@1.0.5) (2020-06-06)

**Note:** Version bump only for package @novel-segment/dict-loader-core





## [1.0.4](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.3...@novel-segment/dict-loader-core@1.0.4) (2020-05-31)


### Bug Fixes

* 透过后制隐瞒当事人的真实身分之后 ([bba3294](https://github.com/bluelovers/ws-segment/commit/bba329422fdc8cade395d47e6a630018e6943c0a))





## [1.0.3](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.2...@novel-segment/dict-loader-core@1.0.3) (2020-05-31)

**Note:** Version bump only for package @novel-segment/dict-loader-core





## [1.0.2](https://github.com/bluelovers/ws-segment/compare/@novel-segment/dict-loader-core@1.0.1...@novel-segment/dict-loader-core@1.0.2) (2020-05-23)

**Note:** Version bump only for package @novel-segment/dict-loader-core





## 1.0.1 (2020-05-10)


### Features

* update deps ([ed91d1e](https://github.com/bluelovers/ws-segment/commit/ed91d1e81b74370f81938cb163a3a6ccac39c3f2))
