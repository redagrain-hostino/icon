// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  build: {
    // Inline small CSS into HTML to reduce render-blocking requests.
    // Your global stylesheet is ~9KB, which is a good candidate.
    inlineStylesheets: 'always',
  },
});
