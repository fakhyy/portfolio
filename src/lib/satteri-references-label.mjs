// @ts-check
/**
 * Sätteri hast plugin: renames the GFM footnote section heading from
 * "Footnotes" to "References", since posts use footnotes for citations.
 * The heading keeps its id (`footnote-label`), so styling and the
 * table-of-contents filter still apply.
 */
export function referencesLabel(label = 'References') {
	return {
		name: 'blog:references-label',
		element: {
			filter: ['h2'],
			/**
			 * @param {any} node
			 * @param {any} ctx
			 */
			visit(node, ctx) {
				if (node.properties?.id !== 'footnote-label') return;
				ctx.replaceNode(node, {
					...node,
					children: [{ type: 'text', value: label }],
				});
			},
		},
	};
}
