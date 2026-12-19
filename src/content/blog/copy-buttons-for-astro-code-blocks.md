---
title: 'Copy buttons for Astro code blocks, without a plugin'
description: 'A small Shiki transformer adds filenames, language labels and a copy button to every code block, with no extra dependencies.'
pubDate: 'Dec 15 2026'
heroImage: '../../assets/covers/copy-buttons-for-astro-code-blocks.png'
heroAlt: 'A stylized dark code block with colored lines of code and a copy button in its header.'
tags: ['astro', 'shiki', 'javascript', 'accessibility']
---

On a technical blog, code blocks are where readers spend their attention. They copy snippets, compare them with their own files, and scroll sideways through long lines. So the code blocks here get three small features on top of syntax highlighting:

1. a **language label**, so you know what you are looking at;
2. an optional **filename**, so you know where it goes;
3. a **copy button** that copies exactly the source, nothing more.

All of it is built from pieces Astro already ships. No plugin, no new dependency.

## Where the HTML comes from

Astro highlights fenced code blocks with [Shiki](https://shiki.style) at build time. Shiki has a _transformer_ API: hooks that receive the syntax tree of each block (as [hast](https://github.com/syntax-tree/hast)) and may change it before it becomes HTML. Astro passes your transformers straight through from the config:

```js title="astro.config.mjs"
import { codeBlockChrome } from './src/lib/shiki-code-block.mjs';

export default defineConfig({
	markdown: {
		shikiConfig: {
			themes: { light: 'github-light', dark: 'github-dark' },
			defaultColor: false,
			transformers: [codeBlockChrome()],
		},
	},
});
```

The transformer uses the `root` hook, which runs last and sees the whole output. It wraps the `<pre>` in a `<figure>` and adds a header:

```js title="src/lib/shiki-code-block.mjs"
export function codeBlockChrome() {
	return {
		name: 'blog:code-block-chrome',
		root(root) {
			const pre = root.children.find((n) => n.type === 'element' && n.tagName === 'pre');
			if (!pre) return;

			const lang = String(this.options.lang ?? '').toLowerCase();
			const title = parseTitle(this.options.meta?.__raw);

			const header = h('figcaption', { className: ['code-block-header'] }, [
				h('span', { className: ['code-block-meta'] }, [
					...(title ? [text('span', 'code-block-title', title)] : []),
					text('span', 'code-block-lang', lang),
				]),
				copyButton(),
			]);

			root.children = [h('figure', { className: ['code-block'] }, [header, pre])];
		},
	};
}
```

(Simplified: `h`, `text` and `copyButton` stand in for a few lines that build plain hast element objects.)

Replacing the root's children with the figure works because Astro 7's Markdown pipeline takes the first child of whatever Shiki returns and puts it where the code block was.[^pipeline] The same code runs for `.md` and `.mdx` files.

### Filenames from the fence

Everything after the language on the opening fence is the _meta string_. Astro hands it to Shiki as `this.options.meta.__raw`, and a regular expression is enough to find a title in it:

```js
function parseTitle(meta) {
	if (!meta) return undefined;
	const match = meta.match(/(?:title|filename)=(?:"([^"]*)"|'([^']*)'|(\S+))/);
	return match ? (match[1] ?? match[2] ?? match[3]) : undefined;
}
```

So in Markdown you write:

````md
```ts title="src/lib/greet.ts"
export const greet = (name: string) => `Hello, ${name}!`;
```
````

and the header shows `src/lib/greet.ts` next to a dimmer `ts`.

## Two themes, zero JavaScript

Setting `defaultColor: false` is what makes the highlighting follow the site theme. Instead of inline `color:` values, Shiki emits _both_ palettes as CSS variables on every token:

```html
<span style="--shiki-light:#D73A49;--shiki-dark:#F97583">const</span>
```

The stylesheet then picks one, based on the same `data-theme` attribute the rest of the site uses:

```css title="src/styles/code.css"
.astro-code span {
	color: var(--shiki-light);
}
[data-theme='dark'] .astro-code span {
	color: var(--shiki-dark);
}
```

The background is _not_ taken from the Shiki theme. It comes from the site's own `--c-code` token, so code blocks sit comfortably on the page in both modes instead of being a black rectangle in light mode.

## The copy button

The button is rendered at build time but does nothing until a single script wires it up. One delegated listener on `document` handles every block on the page:

```ts title="src/components/CodeCopy.astro"
document.addEventListener('click', async (event) => {
	const button = (event.target as Element | null)?.closest<HTMLButtonElement>('[data-copy-code]');
	if (!button) return;

	// Copy the source text, not the highlighted HTML.
	const code = button.closest('.code-block')?.querySelector('pre code');
	if (!code) return;

	try {
		await copyText(code.textContent ?? '');
		setState(button, 'copied');
	} catch (error) {
		console.error('Could not copy code:', error);
		setState(button, 'error');
	}
});
```

The details that matter:

- **`textContent`, not `innerHTML`.** Shiki wraps every token in a `<span>`, but `textContent` collapses all of that back into the original source, newlines included.
- **A fallback for insecure contexts.** `navigator.clipboard` only exists on HTTPS and `localhost`. When it is missing, `copyText` falls back to a hidden `<textarea>` and `document.execCommand('copy')`.
- **Failure is visible.** If the clipboard is blocked, the button says _Failed_ instead of silently doing nothing, and its accessible label tells screen-reader users to select the code by hand.
- **The label is announced.** The text inside the button sits in an `aria-live="polite"` region, so "Copied!" is read out without moving focus.
- **It resets itself.** After two seconds the button returns to _Copy_, and clicking again restarts the timer instead of stacking timeouts.

## Small screens

On phones, a bordered box inside a padded page wastes the space code needs most. Below 640px the blocks bleed to the screen edges and drop their side borders:

```css
@media (width < 40rem) {
	.prose .code-block {
		margin-inline: calc(-1 * var(--gutter));
		border-inline: 0;
		border-radius: 0;
	}
}
```

Long lines still scroll horizontally inside the block. The page itself never does.

## What is next

A few things would fit naturally into the same transformer:

- [x] Language label
- [x] Filename from the fence meta
- [x] Copy button with error handling
- [ ] Highlighting specific lines, e.g. `{3-5}`
- [ ] Rendering `diff` blocks with added and removed backgrounds

Each one is a few more lines in a hook that already exists, which is the best argument for building this yourself instead of pulling in a plugin.

[^pipeline]: Astro 7 renders Markdown with its Rust-based Sätteri processor. Its highlight step calls Shiki's `codeToHast` with your transformers and uses `root.children[0]` as the replacement for the original `<pre>`.
