import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Both GitHub themes render comments below WCAG AA (4.5:1) on their
// backgrounds, so swap in darker/lighter greys from the same palettes
function accessibleComments() {
  const swaps = { '#6E7781': '#57606A', '#768390': '#8B949E' };
  return {
    name: 'accessible-comments',
    span(node) {
      const style = node.properties.style;
      if (typeof style !== 'string') return;
      node.properties.style = style.replace(/#(6E7781|768390)\b/gi, (m) => swaps[m.toUpperCase()]);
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
      defaultColor: 'light',
      wrap: false,
      transformers: [accessibleComments()],
    },
  },
  integrations: [
    mdx(),
    sitemap(),
  ],
  fonts: [
    {
      provider: fontProviders.bunny(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-ibm-plex',
      weights: [400, 600, 700],
      display: 'swap',
    },
  ],
});
