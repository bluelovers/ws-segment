"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notNpxMaybe = void 0;
exports.checkUpdateSelf = checkUpdateSelf;
exports.checkUpdate = checkUpdate;
exports.findPackagePath = findPackagePath;
exports.readPackageJson = readPackageJson;
const tslib_1 = require("tslib");
const path_1 = require("path");
const pkg_up_1 = tslib_1.__importDefault(require("pkg-up"));
const fs_extra_1 = require("fs-extra");
const update_notifier_1 = require("@yarn-tool/update-notifier");
Object.defineProperty(exports, "notNpxMaybe", { enumerable: true, get: function () { return update_notifier_1.notNpxMaybe; } });
/**
 * 檢查自我更新
 *
 * 檢查 novel-segment-cli 本身是否有可用的更新。
 *
 * @returns 更新通知物件
 */
function checkUpdateSelf() {
    return (0, update_notifier_1.updateNotifier)((0, path_1.join)(__dirname, '..'));
}
/**
 * 檢查指定套件更新
 *
 * 檢查指定 NPM 套件是否有可用的更新。
 *
 * @param name - 套件名稱
 * @returns 更新通知物件
 */
function checkUpdate(name) {
    return (0, update_notifier_1.updateNotifier)(findPackagePath(name));
}
/**
 * 尋找套件路徑
 *
 * 根據套件名稱解析其在系統中的安裝路徑。
 *
 * @param name - 套件名稱
 * @returns 套件根目錄路徑
 */
function findPackagePath(name) {
    return pkg_up_1.default.sync({
        cwd: require.resolve(name)
    });
}
/**
 * 讀取套件 package.json
 *
 * 讀取指定套件的 package.json 檔案內容。
 *
 * @param name - 套件名稱
 * @returns package.json 內容
 */
function readPackageJson(name) {
    let pkg = (0, fs_extra_1.readJSONSync)(findPackagePath(name));
    if (pkg.name != name) {
        throw new Error(`package name not match, '${pkg.name}' != '${name}'`);
    }
    return pkg;
}
//# sourceMappingURL=ncu.js.map