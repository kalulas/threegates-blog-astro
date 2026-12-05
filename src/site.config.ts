import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import type { AstroExpressiveCodeOptions } from "astro-expressive-code";
import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
	// ! Please remember to replace the following site property with your own domain, used in astro.config.ts
	url: "https://www.threegates.net/",
	/*
		- Used to construct the meta title property found in src/components/BaseHead.astro L:11
		- The webmanifest name found in astro.config.ts L:42
		- The link value found in src/components/layout/Header.astro L:35
		- In the footer found in src/components/layout/Footer.astro L:12
	*/
	title: "ThreeGates",
	// Used as both a meta property (src/components/BaseHead.astro L:31 + L:49) & the generated satori png (src/pages/og-image/[slug].png.ts)
	author: "Edward Chen 陈柏铭",
	// Used as the default description meta property and webmanifest description
	description: "欢迎来到 ThreeGates！ThreeGates 是一个我用于分享游戏开发知识和游戏体验的平台，希望你能在这里发现有趣的东西……",
	// HTML lang property, found in src/layouts/Base.astro L:18 & astro.config.ts L:48
	lang: "zh-CN",
	// Meta property, found in src/components/BaseHead.astro L:42
  ogLocale: "zh_CN",
  // Determines whether to show the logo in the templates header
	showLogo: true,
	// Date.prototype.toLocaleDateString() parameters, found in src/utils/date.ts.
	date: {
		options: {
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			timeZone: "Asia/Shanghai",
		},
	},
};

// Used to generate links in both the Header & Footer.
export const menuLinks: { path: string; title: string }[] = [
	{
		path: "/",
		title: "Home",
	},
	{
		path: "/about/",
		title: "About",
	},
	{
		path: "/posts/",
		title: "Blog",
	},
	{
		path: "/notes/",
		title: "Notes",
	},
];

// https://expressive-code.com/reference/configuration/
export const expressiveCodeOptions: AstroExpressiveCodeOptions = {
	// https://expressive-code.com/plugins/line-numbers/
	plugins: [pluginLineNumbers()],
	defaultProps: {
		// 行号：默认显示，终端命令类代码块不显示
		showLineNumbers: true,
		// 长行自动换行：https://expressive-code.com/key-features/word-wrap/
		wrap: true,
		overridesByLang: {
			"bash,sh,shell,zsh,ps,powershell,cmd,bat,console": { showLineNumbers: false },
		},
	},
	styleOverrides: {
		borderRadius: "4px",
		codeFontFamily: "var(--font-jetbrains-mono), var(--font-noto-sans-sc)",
		codeFontSize: "0.875rem",
		codeLineHeight: "1.7142857rem",
		codePaddingInline: "1rem",
		frames: {
			frameBoxShadowCssValue: "none",
		},
		uiLineHeight: "inherit",
	},
	themeCssSelector(theme, { styleVariants }) {
		// If one dark and one light theme are available
		// generate theme CSS selectors compatible with cactus-theme dark mode switch
		if (styleVariants.length >= 2) {
			const baseTheme = styleVariants[0]?.theme;
			const altTheme = styleVariants.find((v) => v.theme.type !== baseTheme?.type)?.theme;
			if (theme === baseTheme || theme === altTheme) return `[data-theme='${theme.type}']`;
		}
		// return default selector
		return `[data-theme="${theme.name}"]`;
	},
	// One dark, one light theme => https://expressive-code.com/guides/themes/#available-themes
	themes: ["tokyo-night", "github-light"],
	useThemedScrollbars: false,
};
