import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

// This repo is a user/organization GitHub Pages site (adityawardhanm.github.io),
// so it deploys at the domain root rather than a /repo-name/ subpath.
export default defineConfig({
  site: 'https://adityawardhanm.github.io',
  integrations: [tailwind(), mdx()],
  devToolbar: { enabled: false },
});
