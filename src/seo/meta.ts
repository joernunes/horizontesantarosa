import {getRoomBySlug} from '../data/accommodation/rooms';
import {en, type Dictionary} from '../locales/en';
import {pt} from '../locales/pt';
import {fr} from '../locales/fr';
import {LANGS, pathFor, type Lang, type Route} from '../lib/routes';

/** Ficheiro sem React: partilhado pela aplicação (useSeo) e pelo plugin de build (HTML estático + sitemap). */
const dictionaries: Record<Lang, Dictionary> = {en, pt, fr};

export interface PageMeta {
  title: string;
  description: string;
  h1: string;
  path: string;
  noindex: boolean;
}

export function pageMeta(lang: Lang, route: Route): PageMeta {
  const t = dictionaries[lang];
  const path = pathFor(lang, route);
  switch (route.name) {
    case 'room': {
      const room = getRoomBySlug(route.slug);
      const name = room ? t.rooms[room.id].name : t.accommodation.title;
      return {title: `${name} | ${t.seo.room.titleSuffix}`, description: t.seo.room.description, h1: name, path, noindex: false};
    }
    case 'notFound':
      return {...t.seo.notFound, h1: t.common.notFound.title, path, noindex: true};
    case 'home':
      return {...t.seo.home, h1: 'Horizonte Santa Rosa', path, noindex: false};
    default: {
      const h1 = {
        accommodation: t.accommodation.title,
        experiences: t.experiences.title,
        services: t.servicesPage.title,
        story: t.story.title,
        location: t.location.title,
        faq: t.faq.title,
        reviews: t.reviews.title,
        booking: t.booking.title,
      }[route.name];
      return {...t.seo[route.name], h1, path, noindex: false};
    }
  }
}

export interface Alternate {
  hreflang: string;
  href: string;
}

/** hreflang entre as 3 línguas + x-default (EN, a língua principal). */
export function alternates(siteUrl: string, route: Route): Alternate[] {
  const list = LANGS.map((l) => ({hreflang: l, href: siteUrl + pathFor(l, route)}));
  return [...list, {hreflang: 'x-default', href: siteUrl + pathFor('en', route)}];
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Etiquetas <head> geradas (marcadas com data-seo para a aplicação as substituir). */
export function headTags(siteUrl: string, lang: Lang, route: Route): string {
  const m = pageMeta(lang, route);
  const t = dictionaries[lang];
  const url = siteUrl + m.path;
  const og = LANGS.filter((l) => l !== lang).map((l) => `<meta data-seo property="og:locale:alternate" content="${dictionaries[l].meta.ogLocale}" />`);
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta data-seo name="description" content="${esc(m.description)}" />`,
    m.noindex ? '<meta data-seo name="robots" content="noindex" />' : '',
    m.noindex ? '' : `<link data-seo rel="canonical" href="${url}" />`,
    ...(m.noindex ? [] : alternates(siteUrl, route).map((a) => `<link data-seo rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`)),
    '<meta data-seo property="og:type" content="website" />',
    '<meta data-seo property="og:site_name" content="Horizonte Santa Rosa" />',
    `<meta data-seo property="og:title" content="${esc(m.title)}" />`,
    `<meta data-seo property="og:description" content="${esc(m.description)}" />`,
    `<meta data-seo property="og:url" content="${url}" />`,
    `<meta data-seo property="og:locale" content="${t.meta.ogLocale}" />`,
    ...og,
    '<meta data-seo name="twitter:card" content="summary" />',
  ]
    .filter(Boolean)
    .join('\n    ');
}
