import type { Language } from '../context/LanguageContext';

/** Páginas além da homepage. Cada idioma tem o seu endereço. */
export const ABOUT_SLUG: Record<Language, string> = { pt: 'sobre', en: 'about', fr: 'a-propos' };

export const aboutPath = (lang: Language) => `/${lang}/${ABOUT_SLUG[lang]}/`;

export const isAboutPage = (): boolean =>
  typeof window !== 'undefined' &&
  /^\/(pt|en|fr)\/(sobre|about|a-propos)\/?$/.test(window.location.pathname);
