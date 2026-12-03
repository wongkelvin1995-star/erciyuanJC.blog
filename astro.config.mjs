import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://erciyuanjc.blog',
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
