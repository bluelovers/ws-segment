
/**
 * 更新通知模組
 *
 * 提供檢查套件更新的功能，支援自我檢查與指定套件檢查。
 */
import PACKAGE_JSON from '../package.json';
import { join } from 'path';
import pkgUp from 'pkg-up';
import { readJSONSync } from "fs-extra";
import { updateNotifier as updateNotifier2, notNpxMaybe, IUpdateNotifierObject } from '@yarn-tool/update-notifier';

/**
 * 檢查是否非 npx 執行環境
 *
 * 用於判斷是否需要顯示更新通知。
 *
 * @see notNpxMaybe
 */
export { notNpxMaybe }

/**
 * 檢查自我更新
 *
 * 檢查 novel-segment-cli 本身是否有可用的更新。
 *
 * @returns 更新通知物件
 */
export function checkUpdateSelf(): IUpdateNotifierObject
{
	return updateNotifier2(join(__dirname, '..'));
}

/**
 * 檢查指定套件更新
 *
 * 檢查指定 NPM 套件是否有可用的更新。
 *
 * @param name - 套件名稱
 * @returns 更新通知物件
 */
export function checkUpdate(name: string): IUpdateNotifierObject
{
	return updateNotifier2(findPackagePath(name));
}

/**
 * 尋找套件路徑
 *
 * 根據套件名稱解析其在系統中的安裝路徑。
 *
 * @param name - 套件名稱
 * @returns 套件根目錄路徑
 */
export function findPackagePath(name: string): string
{
	return pkgUp.sync({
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
export function readPackageJson<T>(name: string): T & typeof PACKAGE_JSON
{
	let pkg = readJSONSync(findPackagePath(name));

	if (pkg.name != name)
	{
		throw new Error(`package name not match, '${pkg.name}' != '${name}'`);
	}

	return pkg;
}
