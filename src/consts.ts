// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Fakhar Sultan';
export const SITE_DESCRIPTION =
	'Writing on code, systems, and the ideas behind them, by Fakhar Sultan (fakhyy), a software engineer working with TypeScript and Rust.';
export const SITE_LOCALE = 'en-US';

export const SITE_AUTHOR = 'Fakhar Sultan';
/** Online handle, used across GitHub, LinkedIn, daily.dev and fakhyy.com. */
export const SITE_AUTHOR_HANDLE = 'fakhyy';
/** Full name as written on fakhyy.com. */
export const SITE_AUTHOR_FULL_NAME = 'M. Fakhar Sultan';
export const SITE_AUTHOR_JOB_TITLE = 'Software Engineer';
/** The author's main site; used in structured data and the About page. */
export const SITE_AUTHOR_URL = 'https://fakhyy.com';
export const SITE_AUTHOR_EMAIL = 'hello@fakhyy.com';

/** GitHub profile linked from the header and footer. */
export const GITHUB_URL = 'https://github.com/fakhyy';

/** Profiles that belong to the author (footer, rel="me", structured data `sameAs`). */
export const SOCIAL_LINKS = [
	{ label: 'GitHub', href: GITHUB_URL, icon: 'github' },
	{ label: 'LinkedIn', href: 'https://linkedin.com/in/fakhyy', icon: 'linkedin' },
	{ label: 'daily.dev', href: 'https://daily.dev/fakhyy', icon: 'dailydev' },
] as const;

/** Primary navigation, in display order. */
export const NAV_LINKS = [
	{ href: '/', label: 'Home' },
	{ href: '/blog', label: 'Blog' },
	{ href: '/tags', label: 'Tags' },
	{ href: '/about', label: 'About' },
] as const;
