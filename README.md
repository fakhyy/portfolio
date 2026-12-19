# portfolio

The source of **[fakhyy.com](https://fakhyy.com)**: the personal site and blog of Fakhar Sultan ([@fakhyy](https://github.com/fakhyy)), a software engineer writing about code, systems, and the ideas behind them.

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), deployed on [Cloudflare](https://www.cloudflare.com).

## Features

- **Reading first:** a 704px text column, with Ubuntu for body text, Geist for headings and JetBrains Mono for code.
- **Light and dark themes:** follows the system setting on the first visit, remembers your choice, and never flashes the wrong theme.
- **Code blocks:** syntax highlighting with Shiki, plus a filename, language label and copy button on each block.
- **Markdown polish:** footnotes, task lists, image captions, click-to-zoom images, and a table of contents that highlights the current section.
- **Discovery:** tags, related posts, share links, an RSS feed and a sitemap.
- **Search and AI engines:** Open Graph and Twitter cards, and schema.org JSON-LD (Person, BlogPosting, FAQ and breadcrumbs). There's also a generated [`/llms.txt`](https://fakhyy.com/llms.txt) summary.
- **Accessible:** semantic HTML, keyboard support throughout, visible focus styles, and support for reduced motion.

## Getting started

You need [Bun](https://bun.sh) and Node.js 22 or later.

```sh
bun install
bun run dev        # http://localhost:4321
```

| Command                  | What it does                                         |
| :----------------------- | :--------------------------------------------------- |
| `bun run dev`            | Start the local dev server                           |
| `bun run build`          | Build the production site                            |
| `bun run preview`        | Preview the production build locally                 |
| `bun run deploy:dry-run` | Build for Cloudflare and run checks without uploading |
| `bun run deploy`         | Build and deploy to Cloudflare                       |

## Writing a post

Add a Markdown or MDX file to `src/content/blog/`:

```md
---
title: 'Post title'
description: 'One or two sentences for the post list, search results and social cards.'
pubDate: 'Dec 19 2026'
heroImage: '../../assets/covers/my-cover.png'
heroAlt: 'Describe the cover image'
tags: ['astro', 'css']
---
```

- **Captions:** give an image a title, as in `![Alt text](./image.png "Caption")`, and it renders as a captioned figure.
- **Filenames on code blocks:** add `title="file.ts"` after the language in a code fence.

## Project structure

```text
src/
├── assets/        Images: covers, diagrams, profile and social card
├── components/    Header, post list, table of contents, share links and more
├── content/blog/  Posts (Markdown and MDX)
├── layouts/       Base page and blog post layouts
├── lib/           Post helpers, SEO structured data, Shiki and Markdown plugins
├── pages/         Routes, plus rss.xml, robots.txt and llms.txt
└── styles/        Theme tokens, prose and code styles
public/            Favicons and the web app manifest
```

Site-wide details, such as the name, handle, social links and navigation, live in `src/consts.ts`.

## Deployment

The site deploys to Cloudflare Workers with the [`@astrojs/cloudflare`](https://docs.astro.build/en/guides/integrations-guide/cloudflare/) adapter. Every page is prerendered and served as a static asset. The Worker is configured in `cloudflare.config.ts`.

```sh
bunx cf auth login   # once
bun run deploy
```

## License

© Fakhar Sultan. All rights reserved for the writing and images. You're welcome to learn from and reuse the code.
