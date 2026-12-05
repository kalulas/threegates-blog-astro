import katex, { type KatexOptions } from "katex";
import type { MdastPluginDefinition } from "satteri";

/**
 * 构建时用 KaTeX 把公式渲染成 HTML，需要在 Sätteri 的 features 里开启 math。
 * 在 mdast 阶段替换公式节点，避免块公式被 Expressive Code 当成代码块处理。
 * 页面还需要引入 katex/dist/katex.min.css。
 */
export function satteriKatexPlugin(options: KatexOptions = {}): MdastPluginDefinition {
	const render = (tex: string, displayMode: boolean) =>
		katex.renderToString(tex, {
			displayMode,
			// 公式写错时显示成红字，不中断构建
			throwOnError: false,
			// 不对公式里直接写中文这类非严格 LaTeX 的写法发出警告
			strict: "ignore",
			...options,
		});

	return {
		name: "katex",
		inlineMath(node) {
			return { type: "html", value: render(node.value, false) };
		},
		math(node) {
			return { type: "html", value: render(node.value, true) };
		},
	};
}
