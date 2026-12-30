import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

const pages = ['', 'services', 'quote', 'about', 'contact', 'privacy'];

export default defineConfig({
  plugins: [vue()],
  build: {
    rolldownOptions: {
      input: Object.fromEntries(
        pages.map((page) => [page || 'home', resolve(import.meta.dirname, page, 'index.html')]),
      ),
    },
  },
});
