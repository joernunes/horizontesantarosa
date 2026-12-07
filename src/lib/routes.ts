import {ROOMS, getRoomBySlug} from '../data/accommodation/rooms';

export const LANGS = ['en', 'pt', 'fr'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';
export const isLang = (v: unknown): v is Lang => typeof v === 'string' && (LANGS as readonly string[]).includes(v);

/** Páginas simples (um segmento de URL). A página de quarto tem o seu próprio formato. */
export const SIMPLE_ROUTES = ['accommodation', 'experiences', 'services', 'story', 'location', 'faq', 'reviews', 'booking'] as const;
export type SimpleRoute = (typeof SIMPLE_ROUTES)[number];

/** Segmentos de URL localizados (SEO). */
export const SEGMENTS: Record<Lang, Record<SimpleRoute, string>> = {
  en: {accommodation: 'accommodation', experiences: 'experiences', services: 'services', story: 'our-story', location: 'location', faq: 'faq', reviews: 'reviews', booking: 'booking'},
  pt: {accommodation: 'alojamento', experiences: 'experiencias', services: 'servicos', story: 'a-nossa-historia', location: 'localizacao', faq: 'perguntas-frequentes', reviews: 'opinioes', booking: 'reservar'},
  fr: {accommodation: 'hebergement', experiences: 'experiences', services: 'services', story: 'notre-histoire', location: 'localisation', faq: 'faq', reviews: 'avis', booking: 'reserver'},
};

export type Route = {name: 'home'} | {name: SimpleRoute} | {name: 'room'; slug: string} | {name: 'notFound'};

export function pathFor(lang: Lang, route: Route): string {
  const s = SEGMENTS[lang];
  if (route.name === 'room') return `/${lang}/${s.accommodation}/${route.slug}/`;
  if (route.name === 'home' || route.name === 'notFound') return `/${lang}/`;
  return `/${lang}/${s[route.name]}/`;
}

/** Interpreta um pathname. lang é null se o primeiro segmento não for uma língua. */
export function parsePath(pathname: string): {lang: Lang | null; route: Route} {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return {lang: null, route: {name: 'home'}};
  const [first, second, third] = parts;
  if (!isLang(first)) return {lang: null, route: {name: 'notFound'}};
  const lang = first;
  if (parts.length === 1) return {lang, route: {name: 'home'}};
  const s = SEGMENTS[lang];
  const name = SIMPLE_ROUTES.find((r) => s[r] === second);
  if (name && parts.length === 2) return {lang, route: {name}};
  if (name === 'accommodation' && parts.length === 3 && getRoomBySlug(third)) return {lang, route: {name: 'room', slug: third}};
  return {lang, route: {name: 'notFound'}};
}

/** Todas as rotas indexáveis (HTML estático e sitemap). */
export const indexableRoutes = (): Route[] => [
  {name: 'home'},
  {name: 'accommodation'},
  ...ROOMS.map((r): Route => ({name: 'room', slug: r.slug})),
  {name: 'experiences'},
  {name: 'services'},
  {name: 'story'},
  {name: 'location'},
  {name: 'faq'},
  {name: 'reviews'},
  {name: 'booking'},
];
