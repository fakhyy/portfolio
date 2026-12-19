---
title: 'Dark mode without the flash'
description: 'How this blog picks a theme before the first paint, remembers your choice, and keeps every color in one place.'
pubDate: 'Dec 12 2026'
heroImage: '../../assets/covers/dark-mode-without-the-flash.png'
heroAlt: 'A disc split down the middle, half light and half dark, on a background split the opposite way.'
tags: ['astro', 'css', 'tailwind', 'accessibility']
---

Most dark-mode bugs are not about colors. They are about _timing_. The page renders in the light theme, a script wakes up a few milliseconds later, and the whole screen blinks to dark. On a fast connection it is a flicker; on a slow one it is a white flashbang at midnight.

This post walks through how this blog avoids that, in three parts: deciding the theme early, keeping colors in one place, and remembering what the reader picked.

## Decide before anything paints

The theme has to be known before the browser draws a single pixel. That rules out anything deferred: a bundled module, a framework island, a `DOMContentLoaded` handler. It needs a small, render-blocking script at the top of `<head>`.

In Astro, a plain `<script>` tag is processed and bundled as a module, and module scripts are deferred by default.[^module] Adding `is:inline` tells Astro to leave the script exactly where it is, so it runs synchronously while the `<head>` is being parsed:

```astro title="src/components/ThemeScript.astro"
<script is:inline>
	(function () {
		var root = document.documentElement;
		var media = window.matchMedia('(prefers-color-scheme: dark)');
		var stored = null;
		try {
			stored = localStorage.getItem('theme');
		} catch (e) {}
		var theme =
			stored === 'light' || stored === 'dark' ? stored : media.matches ? 'dark' : 'light';
		root.dataset.theme = theme;
	})();
</script>
```

A few deliberate choices are hiding in those lines:

- **The order of precedence is explicit.** A saved choice wins; otherwise the operating system's preference decides. A first-time visitor gets whatever their system is set to, which is almost always what they want.
- **`localStorage` is wrapped in `try`.** Some privacy modes and embedded browsers throw on access instead of returning `null`. A theme script that crashes leaves the page in its default state, which is exactly the flash we are trying to avoid.
- **The value is validated.** Anything other than `'light'` or `'dark'` is ignored, so a stale or hand-edited value cannot put the page into an undefined state.
- **It is old-fashioned JavaScript on purpose.** `var` and a function wrapper run everywhere, and the script stays small enough that it costs nothing to block on.

The result is a `data-theme` attribute on `<html>` that is already correct by the time CSS is applied.

![Flowchart: while the browser parses the head, the script checks for a saved choice in localStorage. If there is one it uses the saved theme, otherwise it follows the operating system's prefers-color-scheme. Either way it sets data-theme on the html element before the first paint.](../../assets/diagrams/theme-resolution.png "How the theme is resolved, before the browser paints anything.")

## One place for every color

With the theme set as an attribute, the colors themselves can be plain CSS custom properties, redefined per theme:

```css title="src/styles/global.css"
:root {
	--c-background: #fdfdfc;
	--c-foreground: #18181b;
	--c-body: #2f2f35;
	--c-muted: #66666e;
	--c-link: #2251c4;
	--c-code: #f6f6f4;
	/* … */
	color-scheme: light;
}

[data-theme='dark'] {
	--c-background: #111113;
	--c-foreground: #ededef;
	--c-body: #cdcdd3;
	--c-muted: #9a9aa3;
	--c-link: #93b2ff;
	--c-code: #17171a;
	/* … */
	color-scheme: dark;
}
```

Nothing else in the codebase contains a hex value. Components ask for _roles_ (`foreground`, `muted`, `link`) rather than colors. Adding a third theme, or retuning the dark one, means editing one block.

Setting `color-scheme` matters more than it looks. It tells the browser to render its own UI (scrollbars, form controls, the default canvas color) in the matching mode, so even the parts of the page you did not style agree with the theme.

### Wiring the tokens into Tailwind

This site uses Tailwind CSS v4, which is configured in CSS rather than JavaScript. Two pieces connect it to the tokens. First, a custom `dark` variant keyed to the attribute instead of the media query:

```css
@custom-variant dark (&:where([data-theme='dark'], [data-theme='dark'] *));
```

Then the tokens are exposed as theme colors:

```css
@theme inline {
	--color-background: var(--c-background);
	--color-foreground: var(--c-foreground);
	--color-muted: var(--c-muted);
	--color-link: var(--c-link);
	/* … */
}
```

Now `text-muted` or `border-border` work like any built-in utility, and because they resolve to variables, they switch themes without a single `dark:` prefix. The `dark:` variant is still there for the rare case that needs it, such as swapping the sun and moon icons in the toggle.

> If a component needs `dark:` to look right, that is usually a sign a token is missing.

## Remembering the choice

The toggle itself is deliberately boring. It flips the attribute, saves the new value, and updates its own label so screen readers announce what the button _will_ do:

```ts title="src/components/ThemeToggle.astro"
function setTheme(theme: 'light' | 'dark') {
	root.dataset.theme = theme;
	try {
		localStorage.setItem('theme', theme);
	} catch {
		// Storage unavailable: the choice lasts for this page only.
	}
	syncLabels(); // "Switch to light theme" / "Switch to dark theme"
}
```

There is one more subtle case. If a reader has never touched the toggle, the site should keep following their system, including when the system switches at sunset. The head script listens for that, but only acts while no explicit choice has been saved (simplified here; the real version also guards `localStorage`):

```js
media.addEventListener('change', function (event) {
	var saved = localStorage.getItem('theme');
	if (saved !== 'light' && saved !== 'dark') {
		root.dataset.theme = event.matches ? 'dark' : 'light';
	}
});
```

Once someone clicks the toggle, their choice is final until they click it again. That is the behavior people expect, even if they never think about it.

## The checklist

If you are building this yourself, these are the things worth verifying:

- [x] The theme script runs before any stylesheet or body content.
- [x] A saved choice survives a reload, even when the system preference disagrees.
- [x] With nothing saved, the page follows system changes live.
- [x] Every component reads colors from tokens, not literals.
- [x] The toggle has an accessible label that describes the action.
- [x] Native controls and scrollbars match, via `color-scheme`.

None of it is clever. It just happens in the right order.

[^module]: Module scripts behave like `defer`: they download in parallel but only execute after the document has been parsed, which is far too late to prevent a flash.
