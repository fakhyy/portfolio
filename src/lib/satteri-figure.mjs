// @ts-check
/**
 * Sätteri hast plugin: turns a captioned Markdown image into a real figure.
 *
 *   ![Alt text describing the image](./diagram.png "Caption shown under the image")
 *
 * becomes
 *
 *   <figure><img alt="Alt text describing the image" …><figcaption>Caption shown under the image</figcaption></figure>
 *
 * Only images that stand alone in their own paragraph and have a title are
 * converted; inline images and images without a title are left untouched.
 * Runs before Astro's image optimisation, so the <img> is still optimised.
 */

/** @param {any} node */
const isBlankText = (node) => node.type === 'text' && !String(node.value).trim();

export function figureCaptions() {
	return {
		name: 'blog:figure-captions',
		element: {
			filter: ['p'],
			/**
			 * @param {any} node
			 * @param {any} ctx
			 */
			visit(node, ctx) {
				const children = (node.children ?? []).filter((/** @type {any} */ c) => !isBlankText(c));
				if (children.length !== 1) return;

				const [img] = children;
				if (img.type !== 'element' || img.tagName !== 'img') return;

				const caption = img.properties?.title;
				if (typeof caption !== 'string' || !caption.trim()) return;

				// The caption replaces the tooltip, so drop `title` from the image.
				const { title: _title, ...properties } = img.properties;

				ctx.replaceNode(node, {
					type: 'element',
					tagName: 'figure',
					properties: {},
					children: [
						{ type: 'element', tagName: 'img', properties, children: [] },
						{
							type: 'element',
							tagName: 'figcaption',
							properties: {},
							children: [{ type: 'text', value: caption.trim() }],
						},
					],
				});
			},
		},
	};
}
