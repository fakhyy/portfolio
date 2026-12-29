import { readdirSync, readFileSync } from 'node:fs';

const blogDir = new URL('../content/blog/', import.meta.url);

/** Reads a date field from a post's frontmatter; the content schema validates the rest. */
function readDate(frontmatter, field) {
	const value = frontmatter.match(new RegExp(`^${field}:\\s*(['"]?)(.+?)\\1\\s*$`, 'm'))?.[2];
	return value ? new Date(value) : undefined;
}

/** Maps each post's URL path to the date it was last updated, or published if never updated. */
function postDates() {
	const dates = new Map();
	for (const file of readdirSync(blogDir, { recursive: true })) {
		if (!/\.mdx?$/.test(file)) continue;
		const source = readFileSync(new URL(file, blogDir), 'utf8');
		const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
		const date = readDate(frontmatter, 'updatedDate') ?? readDate(frontmatter, 'pubDate');
		if (date && !Number.isNaN(date.getTime())) {
			dates.set(`/blog/${file.replace(/\.mdx?$/, '')}/`, date);
		}
	}
	return dates;
}

/** `serialize` option for @astrojs/sitemap: adds <lastmod> to blog posts. */
export function sitemapLastmod() {
	let dates;
	return (item) => {
		dates ??= postDates();
		const date = dates.get(new URL(item.url).pathname);
		return date ? { ...item, lastmod: date.toISOString() } : item;
	};
}
