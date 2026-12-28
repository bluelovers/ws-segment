"use strict";
/**
 * Created by user on 2020/5/11.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDictPath = getDictPath;
const __1 = require("../");
const path_1 = require("path");
/**
 * 組出指定字典檔位於字典根目錄 (DICT_ROOT) 下的完整路徑
 *
 * @param id - 字典識別碼
 * @param file - 字典檔名
 * @param argv - 附加的路徑片段
 * @returns 字典檔的完整路徑
 */
function getDictPath(id, file, ...argv) {
    return (0, path_1.join)(__1.DICT_ROOT, ...[id, file].concat(argv));
}
exports.default = getDictPath;
//# sourceMappingURL=dict.js.map