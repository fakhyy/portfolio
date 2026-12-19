import rss from '@astrojs/rss';
import { getPosts } from '../lib/posts';
import {
	SITE_AUTHOR,
	SITE_AUTHOR_EMAIL,
	SITE_AUTHOR_HANDLE,
	SITE_DESCRIPTION,
	SITE_LOCALE,
	SITE_TITLE,
} from '../consts';

export async function GET(context) {
	const posts = await getPosts();

	// RSS 2.0 author fields take the form "email (Name)".
	const author = `${SITE_AUTHOR_EMAIL} (${SITE_AUTHOR} / ${SITE_AUTHOR_HANDLE})`;

	return rss({
		title: `${SITE_TITLE} (${SITE_AUTHOR_HANDLE})`,
		description: SITE_DESCRIPTION,
		site: context.site,
		customData: `<language>${SITE_LOCALE.toLowerCase()}</language><managingEditor>${author}</managingEditor><webMaster>${author}</webMaster>`,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			link: `/blog/${post.id}/`,
			categories: post.data.tags,
			author,
		})),
	});
}
