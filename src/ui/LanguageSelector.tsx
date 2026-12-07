import {Link, useRouter} from '../lib/router';
import {dictionaries, useI18n} from '../lib/i18n';
import {LANGS} from '../lib/routes';

/** Seletor de idioma: ligações reais para a mesma página no outro idioma (rastreáveis e partilháveis). */
export function LanguageSelector({className = '', tone = 'dark'}: {className?: string; tone?: 'dark' | 'light'}) {
  const {lang, t} = useI18n();
  const {route, href, search} = useRouter();
  const qs = search.toString();
  return (
    <nav aria-label={t.common.language.label} className={`flex items-center gap-1 ${className}`}>
      {LANGS.map((l) => {
        const active = l === lang;
        return (
          <Link
            key={l}
            to={href(route, l) + (qs ? `?${qs}` : '')}
            lang={l}
            hrefLang={l}
            aria-current={active ? 'true' : undefined}
            aria-label={dictionaries[l].meta.label}
            className={`flex min-h-11 min-w-11 items-center justify-center px-1 text-xs font-semibold tracking-wider ${tone === 'light' ? (active ? 'text-white underline decoration-white decoration-1 underline-offset-8' : 'text-white/75 hover:text-white') : active ? 'text-forest underline decoration-earth decoration-2 underline-offset-8' : 'text-muted hover:text-forest'}`}
          >
            {dictionaries[l].meta.short}
          </Link>
        );
      })}
    </nav>
  );
}
