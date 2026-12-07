import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {LANGS, indexableRoutes, pathFor} from './src/lib/routes';
import {alternates, headTags, pageMeta} from './src/seo/meta';

const SITE_URL = (process.env.SITE_URL || 'https://horizontesantarosa.com').replace(/\/$/, '');

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/**
 * SEO no build: emite um HTML por rota e língua (título, descrição, canonical, hreflang, og, h1 de reserva),
 * mais sitemap.xml e robots.txt. A aplicação continua a arrancar normalmente por cima.
 * Domínio final: SITE_URL=https://dominio.com npm run build
 */
function seoPages(): Plugin {
  return {
    name: 'seo-pages',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_opts, bundle) {
      const shell = bundle['index.html'];
      if (!shell || shell.type !== 'asset') return;
      const html = String(shell.source);

      for (const lang of LANGS) {
        for (const route of indexableRoutes()) {
          const m = pageMeta(lang, route);
          const out = html
            .replace('<html lang="en">', `<html lang="${lang}">`)
            .replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, headTags(SITE_URL, lang, route))
            .replace(/<!--redirect-start-->[\s\S]*?<!--redirect-end-->/, '')
            .replace(/<h1>[\s\S]*?<\/h1>\s*<p>[\s\S]*?<\/p>/, `<h1>${esc(m.h1)}</h1>\n        <p>${esc(m.description)}</p>`);
          this.emitFile({type: 'asset', fileName: `${m.path.replace(/^\//, '')}index.html`, source: out});
        }
      }

      const today = new Date().toISOString().slice(0, 10);
      const urls = LANGS.flatMap((lang) =>
        indexableRoutes().map((route) => {
          const alt = alternates(SITE_URL, route)
            .map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`)
            .join('');
          return `<url><loc>${SITE_URL}${pathFor(lang, route)}</loc><lastmod>${today}</lastmod>${alt}</url>`;
        }),
      );
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>\n`,
      });
      this.emitFile({type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`});
      },
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), seoPages()],
    define: {__SITE_URL__: JSON.stringify(SITE_URL)},
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
