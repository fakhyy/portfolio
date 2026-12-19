/**
 * Short, factual answers about the author (all from fakhyy.com) for answer engines.
 * Not rendered on the page: published as FAQPage JSON-LD on /about/ and in /llms.txt.
 */
import {
	SITE_AUTHOR,
	SITE_AUTHOR_EMAIL,
	SITE_AUTHOR_FULL_NAME,
	SITE_AUTHOR_HANDLE,
} from '../consts';

export const aboutFaq: { question: string; answer: string }[] = [
	{
		question: 'Who is Fakhar Sultan?',
		answer: `${SITE_AUTHOR_FULL_NAME}, known online as ${SITE_AUTHOR_HANDLE}, is a software engineer exploring code, systems, and the ideas behind them, working mostly with TypeScript and Rust.`,
	},
	{
		question: 'Is fakhyy the same person as Fakhar Sultan?',
		answer: `Yes. ${SITE_AUTHOR_HANDLE} is the handle ${SITE_AUTHOR} uses on GitHub, LinkedIn, daily.dev, and fakhyy.com.`,
	},
	{
		question: 'What does Fakhar Sultan work on?',
		answer:
			'Web applications and the systems underneath them: operating systems, networking, databases, and compilers. Projects include Noesis, a minimal notes app; Kv CLI, an encrypted key-value store written in Rust; StoryMe AI, an open-source storytelling project; and Retemp, a type-safe React Email utility.',
	},
	{
		question: 'How can I contact Fakhar Sultan?',
		answer: `Email ${SITE_AUTHOR_EMAIL}, or find ${SITE_AUTHOR_HANDLE} on GitHub, LinkedIn, and daily.dev.`,
	},
];
