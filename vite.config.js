import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const pages = JSON.parse(readFileSync(new URL('./pages.json', import.meta.url), 'utf8'));
export default defineConfig({
  plugins: [{
    name: 'bear-page-routes',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const [pathname, query] = (req.url || '/').split('?');
        const file = pathname.slice(1) + '.html';
        if (pages.includes(file)) req.url = '/' + file + (query ? '?' + query : '');
        next();
      });
    }
  }],
  build: { rollupOptions: {
    input: Object.fromEntries(pages.map((page, i) => ['page' + i, resolve(page)]))
  } }
});
