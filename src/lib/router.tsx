import {createContext, useCallback, useContext, useEffect, useMemo, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode} from 'react';
import {DEFAULT_LANG, isLang, parsePath, pathFor, type Lang, type Route} from './routes';

/** Router mínimo (History API): sem dependências. Rotas: /:lang/…  (ver routes.ts). */

const LANG_KEY = 'hsr_lang';

function savedLang(): Lang | null {
  try {
    const v = localStorage.getItem(LANG_KEY);
    return isLang(v) ? v : null;
  } catch {
    return null;
  }
}

function preferredLang(): Lang {
  const saved = savedLang();
  if (saved) return saved;
  const nav = (navigator.language || '').slice(0, 2).toLowerCase();
  return isLang(nav) ? nav : DEFAULT_LANG;
}

function persistLang(lang: Lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* ignore */
  }
  // Cookie funcional (preferência de idioma), lido pela função de redirecionamento da raiz.
  document.cookie = `${LANG_KEY}=${lang}; path=/; max-age=31536000; SameSite=Lax`;
}

interface Loc {
  pathname: string;
  search: string;
  hash: string;
}

interface RouterValue {
  lang: Lang;
  route: Route;
  search: URLSearchParams;
  navigate: (to: string, opts?: {replace?: boolean}) => void;
  href: (route: Route, lang?: Lang) => string;
}

const Ctx = createContext<RouterValue | null>(null);

const readLoc = (): Loc => ({pathname: location.pathname, search: location.search, hash: location.hash});

export function RouterProvider({children}: {children: ReactNode}) {
  const [loc, setLoc] = useState<Loc>(() => {
    // A raiz "/" abre na língua preferida (cookie/localStorage, navegador, EN por defeito).
    if (location.pathname === '/') {
      history.replaceState(null, '', `/${preferredLang()}/${location.search}${location.hash}`);
    }
    return readLoc();
  });

  useEffect(() => {
    const onPop = () => setLoc(readLoc());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const parsed = useMemo(() => parsePath(loc.pathname), [loc.pathname]);
  const lang: Lang = parsed.lang ?? preferredLang();

  useEffect(() => {
    if (parsed.lang) persistLang(parsed.lang);
  }, [parsed.lang]);

  // Rolar para o topo (ou para a âncora) ao mudar de página.
  useEffect(() => {
    if (loc.hash) {
      document.getElementById(loc.hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [loc.pathname, loc.hash]);

  const navigate = useCallback((to: string, opts?: {replace?: boolean}) => {
    if (opts?.replace) history.replaceState(null, '', to);
    else history.pushState(null, '', to);
    setLoc(readLoc());
  }, []);

  const value = useMemo<RouterValue>(
    () => ({
      lang,
      route: parsed.route,
      search: new URLSearchParams(loc.search),
      navigate,
      href: (route, l = lang) => pathFor(l, route),
    }),
    [lang, parsed.route, loc.search, navigate],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useRouter(): RouterValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useRouter fora do RouterProvider');
  return v;
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

/** Link interno: navega sem recarregar, mas mantém um href real (SEO, abrir em novo separador). */
export function Link({to, onClick, ...rest}: LinkProps) {
  const {navigate} = useRouter();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === '_blank') return;
    e.preventDefault();
    navigate(to);
  };
  return <a href={to} onClick={handle} {...rest} />;
}
