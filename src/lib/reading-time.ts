const WORDS_PER_MINUTE = 220;

/** Rough reading time in whole minutes (min. 1) from Markdown/MDX source. */
export function readingTime(body: string | undefined): number | undefined {
	if (!body) return undefined;
	const text = body
		.replace(/```[\s\S]*?```/g, ' ') // fenced code is skimmed, not read
		.replace(/<[^>]+>/g, ' ')
		.replace(/[#>*_`~\[\]()!-]/g, ' ');
	const words = text.split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
