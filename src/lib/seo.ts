/**
 * schema.org structured data (JSON-LD). Search engines and AI answer engines
 * use these to understand who wrote what; validate at https://validator.schema.org.
 *
 * Identity: one Person node (`#person`) with the full name, the handle
 * "fakhyy" as alternateName, a portrait, and every profile in sameAs. Other
 * nodes reference it by @id so all pages describe the same person.
 */
import type { ImageMetadata } from 'astro';
import profileImage from '../assets/profile.png';
import {
	SITE_AUTHOR,
	SITE_AUTHOR_EMAIL,
	SITE_AUTHOR_FULL_NAME,
	SITE_AUTHOR_HANDLE,
	SITE_AUTHOR_JOB_TITLE,
	SITE_AUTHOR_URL,
	SITE_DESCRIPTION,
	SITE_LOCALE,
	SITE_TITLE,
	SOCIAL_LINKS,
} from '../consts';
import type { Post } from './posts';

const personId = (site: URL) => new URL('/about/#person', site).href;
const websiteId = (site: URL) => new URL('/#website', site).href;

export const KNOWS_ABOUT = [
	'TypeScript',
	'Rust',
	'Python',
	'SQL',
	'Web development',
	'Operating systems',
	'Networking',
	'Databases',
	'Compilers',
];

/** Full Person node. Use once per page; elsewhere reference it with `personRef`. */
export function personSchema(site: URL) {
	return {
		'@type': 'Person',
		'@id': personId(site),
		name: SITE_AUTHOR,
		alternateName: [SITE_AUTHOR_HANDLE, SITE_AUTHOR_FULL_NAME],
		givenName: 'Fakhar',
		familyName: 'Sultan',
		jobTitle: SITE_AUTHOR_JOB_TITLE,
		description: `${SITE_AUTHOR} (${SITE_AUTHOR_HANDLE}) is a software engineer who works mostly with TypeScript and Rust and writes about code, systems, and the ideas behind them.`,
		url: new URL('/about/', site).href,
		image: new URL(profileImage.src, site).href,
		email: `mailto:${SITE_AUTHOR_EMAIL}`,
		knowsAbout: KNOWS_ABOUT,
		sameAs: [SITE_AUTHOR_URL, ...SOCIAL_LINKS.map((link) => link.href)],
	};
}

export const personRef = (site: URL) => ({ '@id': personId(site) });

export function websiteSchema(site: URL) {
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				'@id': websiteId(site),
				name: SITE_TITLE,
				alternateName: [SITE_AUTHOR_HANDLE, `${SITE_AUTHOR} (${SITE_AUTHOR_HANDLE})`],
				description: SITE_DESCRIPTION,
				url: site.href,
				inLanguage: SITE_LOCALE,
				author: personRef(site),
				publisher: personRef(site),
			},
			personSchema(site),
		],
	};
}

export function blogPostingSchema(post: Post, url: URL, site: URL, image: ImageMetadata) {
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'BlogPosting',
				headline: post.data.title,
				description: post.data.description,
				url: url.href,
				mainEntityOfPage: { '@type': 'WebPage', '@id': url.href },
				image: new URL(image.src, site).href,
				datePublished: post.data.pubDate.toISOString(),
				dateModified: (post.data.updatedDate ?? post.data.pubDate).toISOString(),
				keywords: post.data.tags.join(', '),
				inLanguage: SITE_LOCALE,
				isPartOf: { '@id': websiteId(site) },
				author: personRef(site),
				publisher: personRef(site),
			},
			personSchema(site),
		],
	};
}

export function profilePageSchema(site: URL) {
	return {
		'@context': 'https://schema.org',
		'@type': 'ProfilePage',
		url: new URL('/about/', site).href,
		isPartOf: { '@id': websiteId(site) },
		mainEntity: personSchema(site),
	};
}

export function faqSchema(items: { question: string; answer: string }[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: items.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: { '@type': 'Answer', text: item.answer },
		})),
	};
}

export function breadcrumbSchema(items: { name: string; url: URL | string }[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: String(item.url),
		})),
	};
}
