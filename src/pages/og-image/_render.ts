import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import satori, { type SatoriOptions } from "satori";
import sharp from "sharp";
import NotoSansSCBold from "@/assets/fonts/NotoSansSC-Bold-subset.ttf";
import NotoSansSC from "@/assets/fonts/NotoSansSC-Regular-subset.ttf";
import { readCache, writeToCache } from "./_cacheUtil";
import { ogMarkup } from "./_ogMarkup";

export const DEFAULT_BACKGROUND = "14-desk-lamp.jpg";

// satori 不支持 woff2 和可变字体，所以用静态 TTF；裁剪为 GB2312 汉字 + ASCII 以控制体积
const ogOptions: SatoriOptions = {
	fonts: [
		{ data: Buffer.from(NotoSansSC), name: "Noto Sans SC", style: "normal", weight: 400 },
		{ data: Buffer.from(NotoSansSCBold), name: "Noto Sans SC", style: "normal", weight: 700 },
	],
	height: 630,
	width: 1200,
};

const readAsset = (file: string) => fs.readFileSync(path.join(process.cwd(), file));
const toDataUri = (data: Buffer, mime: string) => `data:${mime};base64,${data.toString("base64")}`;

export async function renderOgImage({
	background = DEFAULT_BACKGROUND,
	kicker,
	title,
}: {
	background?: string;
	kicker: string;
	title: string;
}): Promise<Buffer> {
	const backgroundData = readAsset(`src/assets/og-backgrounds/${background}`);
	// 包含背景图内容哈希，替换同名背景图时缓存才会失效
	const backgroundHash = crypto
		.createHash("sha256")
		.update(backgroundData)
		.digest("hex")
		.slice(0, 8);
	const cacheKey = `${title}|${kicker}|${background}|${backgroundHash}`;
	const cached = readCache(cacheKey);
	if (cached) return cached;

	console.info(`Generating new OG image for: ${title}`);
	const svg = await satori(
		ogMarkup({
			background: toDataUri(backgroundData, "image/jpeg"),
			icon: toDataUri(readAsset("public/icon.svg"), "image/svg+xml"),
			kicker,
			title,
		}),
		ogOptions,
	);
	// 照片背景存 PNG 会超过 1MB
	const buffer = await sharp(Buffer.from(svg)).jpeg({ quality: 85, mozjpeg: true }).toBuffer();
	writeToCache(cacheKey, buffer);
	return buffer;
}

export const ogResponse = (buffer: Buffer) =>
	new Response(new Uint8Array(buffer), {
		headers: {
			"Cache-Control": "public, max-age=31536000, immutable",
			"Content-Type": "image/jpeg",
		},
	});
