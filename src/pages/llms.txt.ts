/**
 * /llms.txt (https://llmstxt.org): a plain-Markdown summary of the site for AI
 * assistants and answer engines. Generated at build time from the posts.
 */
import type { APIRoute } from 'astro';
import {
	SITE_AUTHOR,
	SITE_AUTHOR_EMAIL,
	SITE_AUTHOR_FULL_NAME,
	SITE_AUTHOR_HANDLE,
	SITE_AUTHOR_URL,
	SITE_DESCRIPTION,
	SITE_TITLE,
	SOCIAL_LINKS,
} from '../consts';
import { aboutFaq } from '../lib/faq';
import { getPosts, groupByTag, postHref, tagHref } from '../lib/posts';

/** YYYY-MM-DD in the same (local) time zone the frontmatter date was parsed in. */
const ymd = (d: Date) =>
	`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const GET: APIRoute = async ({ site }) => {
	const base = site ?? new URL('http://localhost');
	const abs = (path: string) => new URL(path, base).href;
	const posts = await getPosts();
	const tags = groupByTag(posts);

	const body = `# ${SITE_TITLE} (${SITE_AUTHOR_HANDLE})

> ${SITE_DESCRIPTION}

${SITE_AUTHOR_FULL_NAME}, known online as "${SITE_AUTHOR_HANDLE}", is a software engineer exploring code, systems, and the ideas behind them. Works mostly with TypeScript and Rust; also interested in operating systems, networking, databases, and compilers. "${SITE_AUTHOR}" and "${SITE_AUTHOR_HANDLE}" refer to the same person.

## About

- [About ${SITE_AUTHOR}](${abs('/about/')}): background, projects, and contact details
- Main site: ${SITE_AUTHOR_URL}
- Email: ${SITE_AUTHOR_EMAIL}
${SOCIAL_LINKS.map((link) => `- ${link.label}: ${link.href}`).join('\n')}

## Quick answers

${aboutFaq.map((item) => `- **${item.question}** ${item.answer}`).join('\n')}

## Posts

${posts
	.map(
		(post) =>
			`- [${post.data.title}](${abs(postHref(post))}) (${ymd(post.data.pubDate)}): ${post.data.description}`,
	)
	.join('\n')}

## Topics

${tags.map(({ tag, posts }) => `- [${tag}](${abs(tagHref(tag))}): ${posts.length} post${posts.length === 1 ? '' : 's'}`).join('\n')}

## Optional

- [RSS feed](${abs('/rss.xml')})
- [Sitemap](${abs('/sitemap-index.xml')})
`;

	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
