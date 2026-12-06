import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const [kind, ...args] = process.argv.slice(2);
const folder = args.includes("--folder");
const name = args.find((arg) => !arg.startsWith("--"));

if (!kind || !["post", "note"].includes(kind) || !name || /[\\/]/.test(name)) {
	console.error("Usage: pnpm new-post <name> | pnpm new-note <name> [--folder]");
	process.exit(1);
}

const pad = (n: number) => String(n).padStart(2, "0");

function localISODate(date = new Date()): string {
	const offset = -date.getTimezoneOffset();
	const sign = offset >= 0 ? "+" : "-";
	const abs = Math.abs(offset);
	return (
		`${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
		`T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}` +
		`${sign}${pad(Math.floor(abs / 60))}:${pad(abs % 60)}`
	);
}

function usedSlugs(): Set<string | undefined> {
	const dir = "content/posts";
	return new Set(
		readdirSync(dir, { withFileTypes: true })
			.filter((d) => d.isDirectory())
			.flatMap((d) => ["index.md", "index.mdx"].map((f) => path.join(dir, d.name, f)))
			.filter(existsSync)
			.map((f) => readFileSync(f, "utf8").match(/^slug:\s*"?([^"\s]+)"?/m)?.[1]),
	);
}

function newSlug(): string {
	const used = usedSlugs();
	let slug: string;
	do slug = randomBytes(6).toString("hex");
	while (used.has(slug));
	return slug;
}

const postFile = path.join("content/posts", name, "index.md");
const noteFile = path.join("content/notes", `${name}.md`);
const noteFolderFile = path.join("content/notes", name, "index.md");
const file = kind === "post" ? postFile : folder ? noteFolderFile : noteFile;
const candidates = kind === "post" ? [postFile] : [noteFile, noteFolderFile];

const existing = candidates.find(existsSync);
if (existing) {
	console.error(`Already exists: ${existing}`);
	process.exit(1);
}

const frontmatter =
	kind === "post"
		? [
				`title: "${name}"`,
				`description: ""`,
				`slug: ${newSlug()}`,
				`publishDate: "${localISODate()}"`,
				"tags: []",
			]
		: [`title: "${name}"`, `description: ""`, `publishDate: "${localISODate()}"`];

mkdirSync(path.dirname(file), { recursive: true });
writeFileSync(file, `---\n${frontmatter.join("\n")}\n---\n\n`);
console.log(`Created ${file}`);
