import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

const SITE_URL = (process.env.SITE_URL || 'https://horizontesantarosa.com').replace(/\/$/, '');

// Substitui __SITE_URL__ nos HTML e gera sitemap.xml + robots.txt.
// Para o domínio final: SITE_URL=https://dominio.com npm run build
function seoFiles(): Plugin {
  return {
    name: 'seo-files',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', SITE_URL),
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const alt = (l: string) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}/${l}/"/>`;
      const pages = {"about": {"pt": "sobre", "en": "about", "fr": "a-propos"}, "accommodation": {"pt": "alojamento", "en": "accommodation", "fr": "hebergement"}, "discover": {"pt": "descobrir", "en": "discover", "fr": "decouvrir"}, "plan": {"pt": "planear", "en": "plan-your-stay", "fr": "planifier"}, "terms": {"pt": "termos-de-reserva", "en": "booking-terms", "fr": "conditions-de-reservation"}, "privacy": {"pt": "privacidade", "en": "privacy-policy", "fr": "confidentialite"}};
      const pageUrls = Object.values(pages).map((sl) =>
        (['pt', 'en', 'fr'] as const).map((l) =>
          `<url><loc>${SITE_URL}/${l}/${sl[l]}/</loc><lastmod>${today}</lastmod>${(['pt', 'en', 'fr'] as const).map((k) => `<xhtml:link rel="alternate" hreflang="${k}" href="${SITE_URL}/${k}/${sl[k]}/"/>`).join('')}</url>`).join('')).join('');
      const url = (l: string) =>
        `<url><loc>${SITE_URL}/${l}/</loc><lastmod>${today}</lastmod>${alt('pt')}${alt('en')}${alt('fr')}<xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/"/></url>`;
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${url('pt')}${url('en')}${url('fr')}${pageUrls}</urlset>
`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`,
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), seoFiles()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          pt: path.resolve(__dirname, 'pt/index.html'),
          en: path.resolve(__dirname, 'en/index.html'),
          fr: path.resolve(__dirname, 'fr/index.html'),
          aboutPt: path.resolve(__dirname, 'pt/sobre/index.html'),
          aboutEn: path.resolve(__dirname, 'en/about/index.html'),
          aboutFr: path.resolve(__dirname, 'fr/a-propos/index.html'),
          accommodationPt: path.resolve(__dirname, 'pt/alojamento/index.html'),
          accommodationEn: path.resolve(__dirname, 'en/accommodation/index.html'),
          accommodationFr: path.resolve(__dirname, 'fr/hebergement/index.html'),
          discoverPt: path.resolve(__dirname, 'pt/descobrir/index.html'),
          discoverEn: path.resolve(__dirname, 'en/discover/index.html'),
          discoverFr: path.resolve(__dirname, 'fr/decouvrir/index.html'),
          planPt: path.resolve(__dirname, 'pt/planear/index.html'),
          planEn: path.resolve(__dirname, 'en/plan-your-stay/index.html'),
          planFr: path.resolve(__dirname, 'fr/planifier/index.html'),
          termsPt: path.resolve(__dirname, 'pt/termos-de-reserva/index.html'),
          termsEn: path.resolve(__dirname, 'en/booking-terms/index.html'),
          termsFr: path.resolve(__dirname, 'fr/conditions-de-reservation/index.html'),
          privacyPt: path.resolve(__dirname, 'pt/privacidade/index.html'),
          privacyEn: path.resolve(__dirname, 'en/privacy-policy/index.html'),
          privacyFr: path.resolve(__dirname, 'fr/confidentialite/index.html'),
        },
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
