import { html } from "satori-html";
import { siteConfig } from "@/site.config";

const allowBreakAfterDots = (text: string) => text.replace(/(?<=\w)\.(?=\w)/g, ".\u200B");

export const ogMarkup = ({
	background,
	icon,
	kicker,
	title,
}: {
	background: string; // data URI
	icon: string; // data URI
	kicker: string; // 标题上方的小字
	title: string;
}) =>
	html`<div tw="flex w-full h-full relative" style="font-family: 'Noto Sans SC'">
		<img src="${background}" tw="absolute" style="left: 0; top: 0; width: 1200px; height: 630px;" />
		<div
			tw="absolute flex"
			style="left: 0; top: 0; width: 1200px; height: 630px; background-image: linear-gradient(to top, rgba(12, 12, 18, 0.92) 0%, rgba(12, 12, 18, 0.7) 45%, rgba(12, 12, 18, 0.1) 100%);"
		></div>
		<div tw="flex flex-col justify-end w-full h-full px-16 pb-14 text-white" style="position: relative;">
			<p tw="text-2xl m-0 mb-4 text-[#FFE082]">${kicker}</p>
			<h1 tw="text-6xl font-bold leading-tight m-0">${allowBreakAfterDots(title)}</h1>
			<div tw="flex items-center justify-between mt-12 text-2xl">
				<div tw="flex items-center">
					<img src="${icon}" style="width: 48px; height: 48px;" />
					<span tw="ml-4 font-bold text-3xl">${siteConfig.title}</span>
				</div>
				<span tw="text-[#d4d4d8]">by ${siteConfig.author}</span>
			</div>
		</div>
	</div>`;
