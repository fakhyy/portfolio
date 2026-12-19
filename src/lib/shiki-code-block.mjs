// @ts-check
/**
 * Shiki transformer that wraps every fenced code block in a <figure> with a
 * small header: optional filename, language label and a copy button.
 *
 * Filenames come from the fence meta string, e.g.
 *
 *   ```ts title="src/index.ts"
 *
 * (`filename="…"` is accepted too.) The copy button is wired up client-side
 * in src/components/CodeCopy.astro.
 */

/** @typedef {import('hast').Element} Element */
/** @typedef {import('hast').Root} Root */

const PLAIN_LANGS = new Set(['plaintext', 'text', 'txt', 'plain', '']);

/** @param {string | undefined} meta */
function parseTitle(meta) {
	if (!meta) return undefined;
	const match = meta.match(/(?:title|filename)=(?:"([^"]*)"|'([^']*)'|(\S+))/);
	return match ? (match[1] ?? match[2] ?? match[3]) : undefined;
}

/**
 * @param {string} tagName
 * @param {Record<string, any>} properties
 * @param {Array<Element | { type: 'text', value: string }>} [children]
 * @returns {Element}
 */
function h(tagName, properties, children = []) {
	return { type: 'element', tagName, properties, children };
}

/** @returns {import('shiki').ShikiTransformer} */
export function codeBlockChrome() {
	return {
		name: 'blog:code-block-chrome',
		root(root) {
			const pre = root.children.find(
				/** @returns {node is Element} */
				(node) => node.type === 'element' && node.tagName === 'pre',
			);
			if (!pre) return;

			const rawLang = String(this.options.lang ?? '').toLowerCase();
			const lang = PLAIN_LANGS.has(rawLang) ? 'text' : rawLang;
			const title = parseTitle(/** @type {any} */ (this.options.meta)?.__raw);

			/** @type {Element[]} */
			const headerStart = [];
			if (title) {
				headerStart.push(h('span', { className: ['code-block-title'] }, [{ type: 'text', value: title }]));
			}
			headerStart.push(h('span', { className: ['code-block-lang'] }, [{ type: 'text', value: lang }]));

			const button = h(
				'button',
				{
					type: 'button',
					className: ['code-block-copy'],
					dataCopyCode: '',
					ariaLabel: 'Copy code to clipboard',
				},
				[
					h('span', { className: ['code-block-copy-icon'], ariaHidden: 'true' }),
					h('span', { className: ['code-block-copy-label'], ariaLive: 'polite' }, [
						{ type: 'text', value: 'Copy' },
					]),
				],
			);

			const header = h('figcaption', { className: ['code-block-header'] }, [
				h('span', { className: ['code-block-meta'] }, headerStart),
				button,
			]);

			const figure = h(
				'figure',
				{
					className: ['code-block'],
					dataLanguage: lang,
					...(title ? { dataTitle: title } : {}),
				},
				[header, pre],
			);

			root.children = [figure];
		},
	};
}
