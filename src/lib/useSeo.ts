import {useEffect} from 'react';
import {headTags, pageMeta} from '../seo/meta';
import {dictionaries} from './i18n';
import type {Lang, Route} from './routes';

/** Atualiza título, meta, canonical, hreflang e og ao mudar de página/língua (a aplicação é uma SPA). */
export function useSeo(lang: Lang, route: Route) {
  const key = JSON.stringify(route);
  useEffect(() => {
    const r = JSON.parse(key) as Route;
    document.documentElement.lang = dictionaries[lang].meta.htmlLang;
    document.title = pageMeta(lang, r).title;
    document.head.querySelectorAll('[data-seo]').forEach((n) => n.remove());
    const tpl = document.createElement('template');
    // Só os metadados gerados internamente (sem conteúdo do utilizador).
    tpl.innerHTML = headTags(__SITE_URL__, lang, r).replace(/<title>[\s\S]*?<\/title>/, '');
    document.head.append(tpl.content);
  }, [lang, key]);
}
