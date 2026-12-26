import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';
import { PAGES, SITE } from './src/lib/pages';

// Works both locally (no env vars needed) and on Replit (PORT + BASE_PATH provided)
const port = Number(process.env.PORT) || 5173;
// Default to root base for GitHub Pages custom domains or root deployment.
const basePath = process.env.BASE_PATH || '/';

function head(address: string) {
  const { title, description } = PAGES[address];
  return `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${SITE}${address}" />
    <meta property="og:url" content="${SITE}${address}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />`;
}

/** One file per page: each address answers by itself with its own title, where GitHub Pages would say "404" first. */
const pageFiles = (): Plugin => ({
  name: 'page-files',
  enforce: 'post',
  transformIndexHtml: (html) => html.replace('<!--head-->', head('/')),
  generateBundle(_, bundle) {
    const index = bundle['index.html'];
    if (index?.type !== 'asset') return;
    const html = String(index.source);
    const emit = (fileName: string, source: string) => this.emitFile({ type: 'asset', fileName, source });
    for (const address of Object.keys(PAGES)) if (address !== '/') emit(`${address.slice(1)}.html`, html.replace(head('/'), head(address)));
    emit('404.html', html.replace(head('/'), '<title>Page not found - iChatAI</title>\n    <meta name="robots" content="noindex" />'));
    emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(PAGES).map((address) => `  <url><loc>${SITE}${address}</loc></url>`).join('\n')}\n</urlset>\n`);
  },
});

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    pageFiles(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
    dedupe: ['react', 'react-dom'],
  },
  server: {
    port,
    strictPort: false,
    host: '0.0.0.0',
    allowedHosts: true,
  },
  preview: {
    port,
    host: '0.0.0.0',
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
