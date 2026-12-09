import type { Language } from '../context/LanguageContext';

/** Páginas do site (além da homepage). Cada idioma tem o seu endereço. */
export type PageId = 'about' | 'accommodation' | 'discover' | 'plan';

export const PAGES: Record<PageId, Record<Language, string>> = {
  about: { pt: 'sobre', en: 'about', fr: 'a-propos' },
  accommodation: { pt: 'alojamento', en: 'accommodation', fr: 'hebergement' },
  discover: { pt: 'descobrir', en: 'discover', fr: 'decouvrir' },
  plan: { pt: 'planear', en: 'plan-your-stay', fr: 'planifier' },
};

export const homePath = (lang: Language) => `/${lang}/`;
export const pagePath = (id: PageId, lang: Language) => `/${lang}/${PAGES[id][lang]}/`;

/** Página atual: 'home' ou o id da página, a partir do endereço. */
export function currentPage(): PageId | 'home' {
  if (typeof window === 'undefined') return 'home';
  const m = window.location.pathname.match(/^\/(pt|en|fr)\/([^/]+)\/?$/);
  if (!m) return 'home';
  const lang = m[1] as Language;
  const id = (Object.keys(PAGES) as PageId[]).find((k) => PAGES[k][lang] === m[2]);
  return id ?? 'home';
}

// Compatibilidade com a página Sobre.
export const aboutPath = (lang: Language) => pagePath('about', lang);
export const isAboutPage = () => currentPage() === 'about';
