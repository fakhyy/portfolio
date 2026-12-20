import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** All published posts, newest first. Drafts are included only in dev. */
export async function getPosts(): Promise<Post[]> {
	return (await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft)).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
}

/** URL-safe tag slug: "Web Perf" -> "web-perf". */
export function tagSlug(tag: string): string {
	return tag
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

export function tagHref(tag: string): string {
	return `/tags/${tagSlug(tag)}/`;
}

export function postHref(post: Post): string {
	return `/blog/${post.id}/`;
}

/** Every tag with its posts (newest first), sorted by post count then name. */
export function groupByTag(posts: Post[]) {
	const map = new Map<string, { tag: string; slug: string; posts: Post[] }>();
	for (const post of posts) {
		for (const tag of post.data.tags) {
			const slug = tagSlug(tag);
			const entry = map.get(slug) ?? { tag, slug, posts: [] };
			entry.posts.push(post);
			map.set(slug, entry);
		}
	}
	return [...map.values()].sort(
		(a, b) => b.posts.length - a.posts.length || a.tag.localeCompare(b.tag),
	);
}

/**
 * Posts related to `current`: most shared tags first, then most recent.
 * Falls back to the latest posts so the section is never empty.
 */
export function getRelatedPosts(current: Post, posts: Post[], limit = 4): Post[] {
	const tags = new Set(current.data.tags.map(tagSlug));
	return posts
		.filter((post) => post.id !== current.id)
		.map((post) => ({
			post,
			shared: post.data.tags.filter((tag) => tags.has(tagSlug(tag))).length,
		}))
		.sort(
			(a, b) =>
				b.shared - a.shared || b.post.data.pubDate.valueOf() - a.post.data.pubDate.valueOf(),
		)
		.slice(0, limit)
		.map(({ post }) => post);
}
