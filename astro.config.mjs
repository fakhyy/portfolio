// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';
import { figureCaptions } from './src/lib/satteri-figure.mjs';
import { referencesLabel } from './src/lib/satteri-references-label.mjs';
import { codeBlockChrome } from './src/lib/shiki-code-block.mjs';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://fakhyy.com',
  integrations: [mdx(), sitemap()],

  vite: {
      plugins: [tailwindcss()],
	},

  markdown: {
      // Astro 7's default Markdown processor, extended with image captions and a "References" footnote label.
      processor: satteri({ hastPlugins: [figureCaptions(), referencesLabel()] }),
      shikiConfig: {
          // Dual themes: colors are emitted as CSS variables (--shiki-light / --shiki-dark)
          // and selected in src/styles/code.css based on the active site theme.
          themes: { light: 'github-light', dark: 'github-dark' },
          defaultColor: false,
          transformers: [codeBlockChrome()],
      },
	},

  // Fonts are downloaded at build time and self-hosted (no runtime requests to Google).
  fonts: [
      {
          provider: fontProviders.google(),
          name: 'Ubuntu',
          cssVariable: '--font-ubuntu',
          weights: [400, 500],
          styles: ['normal', 'italic'],
          subsets: ['latin', 'latin-ext'],
          fallbacks: ['system-ui', 'sans-serif'],
      },
      {
          provider: fontProviders.google(),
          name: 'Space Grotesk',
          cssVariable: '--font-geist',
          weights: [500, 600, 700],
          styles: ['normal'],
          subsets: ['latin', 'latin-ext'],
          fallbacks: ['system-ui', 'sans-serif'],
      },
      {
          provider: fontProviders.google(),
          name: 'JetBrains Mono',
          cssVariable: '--font-jetbrains-mono',
          weights: [400, 600],
          styles: ['normal', 'italic'],
          subsets: ['latin', 'latin-ext'],
          fallbacks: ['ui-monospace', 'monospace'],
      },
	],

  // Every page is prerendered, so images are optimized at build time (no Cloudflare Images binding).
  adapter: cloudflare({ imageService: 'compile' }),
});
