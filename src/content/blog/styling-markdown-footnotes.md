---
title: 'Footnotes that feel like part of the page'
description: 'Markdown already generates good footnote HTML. Here is how to style it into something that reads like a publication instead of a browser default.'
pubDate: 'Dec 19 2026'
heroImage: '../../assets/covers/styling-markdown-footnotes.png'
heroAlt: 'A stylized page of text with a numbered footnote reference and a highlighted note below a divider.'
tags: ['css', 'markdown', 'typography', 'accessibility']
---

Footnotes are one of the quiet pleasures of long-form writing. They let an author add a qualification, a source, or a joke without breaking the sentence that carries the argument.[^pleasure] On the web they usually arrive looking like an afterthought: a tiny blue number, a default-styled list at the bottom of the page, and a curly arrow that may or may not be an emoji.

The tempting fix is to replace them with a plugin or a custom component. It is rarely necessary. The HTML that Markdown generates is already well structured and accessible. It just needs styles.

## Start by reading the output

Before writing any CSS, build a page and look at what actually comes out. This blog uses GitHub-flavored Markdown footnotes, which Astro enables by default. A reference in a paragraph becomes:

```html
<sup>
	<a href="#user-content-fn-1" id="user-content-fnref-1"
	   data-footnote-ref aria-describedby="footnote-label">1</a>
</sup>
```

And the notes are collected into a section at the end of the article:

```html
<section data-footnotes class="footnotes">
	<h2 class="sr-only" id="footnote-label">Footnotes</h2>
	<ol>
		<li id="user-content-fn-1">
			<p>
				The note text.
				<a href="#user-content-fnref-1" data-footnote-backref
				   aria-label="Back to reference 1">↩</a>
			</p>
		</li>
	</ol>
</section>
```

That is a lot of good work already done for us. Each reference and note has a stable `id`, so links work both ways. The data attributes give us precise hooks that will not collide with anything else. The reference points at the section heading with `aria-describedby`, and the back-link has a real label instead of reading out "leftwards arrow with hook".

So the job is styling, not rebuilding.

## The reference marks

A footnote number should be easy to find and easy to hit, but should not shout. The rules here keep it small, set it in the heading typeface so it reads as part of the page's apparatus rather than the prose, and remove the underline that every other link gets:

```css title="src/styles/prose.css"
.prose :where(sup) {
	font-size: 0.75em;
	line-height: 0;
	position: relative;
	vertical-align: baseline;
	top: -0.5em;
}

.prose :where(a[data-footnote-ref]) {
	padding-inline: 0.15em;
	font-family: var(--font-geist);
	font-weight: 600;
	text-decoration: none;
}
```

The `line-height: 0` with relative positioning is an old trick worth keeping. The browser's default `vertical-align: super` pushes the line box taller, so any line containing a footnote ends up with slightly more space above it. Positioning the number instead leaves the rhythm of the paragraph untouched.

## The notes section

At the bottom, the notes should be clearly secondary: smaller, muted, separated by a rule, but still comfortable to read.

```css
.prose :where(.footnotes) {
	margin-top: 3.5em;
	padding-top: 1.5em;
	border-top: 1px solid var(--c-border);
	font-size: 0.875em;
	color: var(--c-muted);
}
```

### Showing the hidden heading

The generated heading carries an `sr-only` class: it exists for screen readers and is visually hidden. Showing it as a small uppercase label gives sighted readers the same cue, but there is a catch. This site uses Tailwind CSS v4, which puts its utilities in a native cascade layer, and in the cascade **any unlayered rule beats every layered one**, regardless of specificity. A selector in the `components` layer can never override `sr-only` from the `utilities` layer.

So this single rule lives outside any layer, on purpose:

```css
.prose .footnotes > h2#footnote-label {
	position: static;
	width: auto;
	height: auto;
	clip: auto;
	clip-path: none;
	white-space: normal;
	/* …then the label typography */
}
```

It is the only unlayered rule in the stylesheet, and it has a comment explaining why. Exceptions to a system should be loud.

## The arrow that becomes an emoji

The back-link is the character `↩` (U+21A9). Some platforms, notably iOS, can render it as a colorful emoji, which looks out of place next to small gray text. The fix is a _variation selector_: U+FE0E after the character asks for its plain text presentation.

We cannot change the generated text, but we can hide it and draw our own:

```css
.prose :where(a[data-footnote-backref]) {
	font-size: 0;
	text-decoration: none;
}

.prose :where(a[data-footnote-backref])::after {
	content: '\21A9\FE0E';
	font-size: 1rem;
}
```

Because the link keeps its `aria-label`, nothing changes for assistive technology. The visible glyph is purely decorative.

## Knowing where you landed

Jumping to a note and back is disorienting on a long page: your eye has to find the right line again. Two small touches help.

First, the `:target` pseudo-class highlights whichever element the URL fragment points at, so the note you jumped to (and, on the way back, the number you came from) is briefly marked:

```css
.prose :where(.footnotes li:target) {
	background-color: var(--c-note);
}

.prose :where(a[data-footnote-ref]:target) {
	background-color: var(--c-mark);
}
```

Second, `scroll-margin-top` stops the target from landing flush against the top edge of the viewport, and smooth scrolling is enabled only for readers who have not asked for reduced motion.[^motion]

> The best footnote styling is the kind you only notice when it is missing.

## Summary

- **Inspect the real output first.** The HTML from Markdown is usually better than what you would write by hand.
- **Style with the hooks it gives you:** `data-footnote-ref`, `data-footnote-backref`, `.footnotes`.
- **Keep references from disturbing line height** by positioning them instead of using `vertical-align: super`.
- **Mind the cascade layers** when overriding utility classes.
- **Force text presentation** for symbols that can turn into emoji.
- **Use `:target`** to show readers where they landed.

[^pleasure]: Footnotes are also a good test of a reading layout. If a page handles them well, it usually handles everything else well too.

[^motion]: In CSS: `scroll-behavior: smooth` is set inside `@media (prefers-reduced-motion: no-preference)`, so it never applies to readers who have asked to reduce motion.
