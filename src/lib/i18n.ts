import {en, type Dictionary} from '../locales/en';
import {pt} from '../locales/pt';
import {fr} from '../locales/fr';
import {useRouter} from './router';
import type {Lang} from './routes';

export const dictionaries: Record<Lang, Dictionary> = {en, pt, fr};

export function useI18n() {
  const {lang} = useRouter();
  return {lang, t: dictionaries[lang]};
}

export function formatPrice(amount: number, lang: Lang, currency = 'EUR'): string {
  return new Intl.NumberFormat(dictionaries[lang].meta.htmlLang, {style: 'currency', currency, maximumFractionDigits: 0}).format(amount);
}
