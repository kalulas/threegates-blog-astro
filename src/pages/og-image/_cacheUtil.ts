import { cacheDir } from "astro:config/server";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// 修改卡片布局、字体或输出格式后需升级版本号，否则会继续使用旧缓存
const CACHE_VERSION = "v3";

// Cache directory, defaults to node_modules/.astro/og-images
const CACHE_DIR = path.join(fileURLToPath(cacheDir), "og-images");

// Check cache directory exists, if not create dir
function checkCacheDirExists() {
	if (!fs.existsSync(CACHE_DIR)) {
		fs.mkdirSync(CACHE_DIR, { recursive: true });
	}
}

function getCacheKey(key: string): string {
	const content = `${CACHE_VERSION}-${key}`;
	return crypto.createHash("sha256").update(content).digest("hex").slice(0, 16);
}

// Return an OG Image from cache if it exists
export function readCache(key: string): Buffer | null {
	checkCacheDirExists();

	const cacheKey = getCacheKey(key);
	const cacheFilePath = path.join(CACHE_DIR, `${cacheKey}.jpg`);

	if (fs.existsSync(cacheFilePath)) {
		console.info(`Found cached OG image for: ${key}`);
		return fs.readFileSync(cacheFilePath);
	}

	return null;
}

// Save image to cache
export function writeToCache(key: string, data: Buffer): void {
	const cacheKey = getCacheKey(key);
	fs.writeFileSync(path.join(CACHE_DIR, `${cacheKey}.jpg`), data);
}
