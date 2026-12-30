import { readdirSync, readFileSync, appendFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { filenameId, postId } from './src/lib/permalinks';

const POSTS_DIR = new URL('./src/content/posts/', import.meta.url);

// Map each post file to its old (filename-based) and current URL ids
function readPostIds() {
  return readdirSync(POSTS_DIR)
    .filter((file) => /^[^_].*\.mdx?$/.test(file))
    .map((file) => {
      const source = readFileSync(new URL(file, POSTS_DIR), 'utf8');
      const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      const slug = frontmatter.match(/^slug:\s*['"]?([^'"\r\n]+?)['"]?\s*$/m)?.[1];
      const published = !/^published:\s*false\s*$/m.test(frontmatter);
      return { file, published, from: filenameId(file), to: postId(file, slug) };
    });
}

// Fails the build on duplicate note URLs, and writes 301s from the
// date-prefixed URLs Astro used before dates were stripped
function notePermalinks() {
  return {
    name: 'note-permalinks',
    hooks: {
      'astro:config:setup': () => {
        const seen = new Map();
        for (const { file, to } of readPostIds()) {
          if (seen.has(to)) {
            throw new Error(
              `Notes "${seen.get(to)}" and "${file}" both resolve to /notes/${to}/. Add a \`slug\` to one of them.`
            );
          }
          seen.set(to, file);
        }
      },
      'astro:build:done': ({ dir }) => {
        const lines = readPostIds()
          .filter(({ published, from, to }) => published && from !== to)
          .map(({ from, to }) => `/notes/${from}/  /notes/${to}/  301`);
        appendFileSync(fileURLToPath(new URL('_redirects', dir)), lines.join('\n') + '\n');
      },
    },
  };
}

// Both GitHub themes render comments below WCAG AA (4.5:1) on their
// backgrounds, and the light theme's purple fails on the tinted code blocks
// in notes, so swap in darker/lighter shades from the same palettes
function accessibleColours() {
  const swaps = { '#6E7781': '#57606A', '#768390': '#8B949E', '#8250DF': '#6639BA' };
  return {
    name: 'accessible-colours',
    span(node) {
      const style = node.properties.style;
      if (typeof style !== 'string') return;
      node.properties.style = style.replace(/#(6E7781|768390|8250DF)\b/gi, (m) => swaps[m.toUpperCase()]);
    },
  };
}

export default defineConfig({
  site: 'https://danmatthew.co.uk',
  trailingSlash: 'always',
  prefetch: true,
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-default', dark: 'github-dark-dimmed' },
      // Emit only --shiki-light/--shiki-dark, so code blocks follow the page's
      // color-scheme (and the user's theme setting) through light-dark()
      defaultColor: false,
      wrap: false,
      transformers: [accessibleColours()],
    },
  },
  integrations: [
    mdx(),
    sitemap(),
    notePermalinks(),
  ],
  fonts: [
    {
      provider: fontProviders.bunny(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-ibm-plex',
      weights: [400, 600, 700],
      display: 'swap',
    },
    {
      provider: fontProviders.bunny(),
      name: 'Atkinson Hyperlegible',
      cssVariable: '--font-atkinson',
      weights: [400, 700],
      display: 'swap',
    },
    // Home, notes and projects. Instrument Serif has a single weight, so never request bold
    {
      provider: fontProviders.bunny(),
      name: 'Instrument Serif',
      cssVariable: '--font-instrument-serif',
      weights: [400],
      styles: ['normal', 'italic'],
      fallbacks: ['Georgia', 'serif'],
      display: 'swap',
    },
    {
      provider: fontProviders.bunny(),
      name: 'Instrument Sans',
      cssVariable: '--font-instrument-sans',
      weights: [400, 600, 700],
      styles: ['normal', 'italic'],
      fallbacks: ['system-ui', 'sans-serif'],
      display: 'swap',
    },
  ],
});
