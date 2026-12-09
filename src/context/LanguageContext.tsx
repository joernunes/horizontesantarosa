import React, { createContext, useContext, useState, useEffect } from 'react';
import { pt } from '../i18n/pt';
import { en } from '../i18n/en';
import { fr } from '../i18n/fr';
import { ABOUT_SLUG, isAboutPage } from '../lib/pages';

export const LANGUAGES = ['pt', 'en', 'fr'] as const;
export type Language = (typeof LANGUAGES)[number];
export const LANGUAGE_LABELS: Record<Language, string> = { pt: 'Português', en: 'English', fr: 'Français' };

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  /** Escolhe o texto no idioma atual: tr(português, inglês, francês) */
  tr: (pt: string, en: string, fr: string) => string;
}

const translations: Record<Language, Record<string, string>> = { pt, en, fr };

const isLanguage = (v: unknown): v is Language => LANGUAGES.includes(v as Language);

const LanguageContext = createContext<LanguageContextType>({
  lang: 'pt',
  setLang: () => {},
  t: (key: string) => key,
  tr: (p) => p,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const fromPath = window.location.pathname.match(/^\/(pt|en|fr)(?:\/|$)/)?.[1];
      if (isLanguage(fromPath)) return fromPath;
      const saved = localStorage.getItem('hsr_lang');
      if (isLanguage(saved)) return saved;
      const nav = navigator.language.slice(0, 2).toLowerCase();
      if (isLanguage(nav)) return nav;
    }
    return 'pt';
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    if (typeof window === 'undefined') return;
    localStorage.setItem('hsr_lang', newLang);
    // Cookie funcional: o servidor usa-o para abrir "/" no idioma que o visitante escolheu.
    document.cookie = `hsr_lang=${newLang}; path=/; max-age=31536000; SameSite=Lax`;
    const m = window.location.pathname.match(/^\/(pt|en|fr)(\/|$)/);
    if (m && m[1] !== newLang) {
      const slug = ABOUT_SLUG[newLang];
      const onAbout = isAboutPage();
      window.location.assign(onAbout ? `/${newLang}/${slug}/` : `/${newLang}/${window.location.hash}`);
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: string): string => translations[lang]?.[key] || translations.pt[key] || key;
  const tr = (p: string, e: string, f: string): string => (lang === 'en' ? e : lang === 'fr' ? f : p);

  return <LanguageContext.Provider value={{ lang, setLang, t, tr }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
