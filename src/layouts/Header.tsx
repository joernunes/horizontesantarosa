import {useEffect, useRef, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {Link, useRouter} from '../lib/router';
import {useI18n} from '../lib/i18n';
import {BRAND} from '../config/brand';
import {Container} from '../ui/Container';
import {LanguageSelector} from '../ui/LanguageSelector';
import {WhatsAppCTA} from '../ui/WhatsAppCTA';

type NavName = 'accommodation' | 'experiences' | 'services' | 'story' | 'location' | 'faq' | 'reviews' | 'booking';

export function Header() {
  const {t} = useI18n();
  const {href, route} = useRouter();
  const [open, setOpen] = useState(false);
  const drawer = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // Na homepage o cabeçalho é transparente sobre a fotografia; fica sólido ao fazer scroll ou com o menu aberto.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fecha ao navegar.
  useEffect(() => setOpen(false), [route]);

  // Menu aberto: bloqueia o scroll, Escape fecha, Tab fica dentro do menu e o foco volta ao botão ao fechar.
  useEffect(() => {
    if (!open) return;
    const root = drawer.current;
    const focusables = () => Array.from(root?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
      if (e.key === 'Tab') {
        const f = [button.current, ...focusables()].filter(Boolean) as HTMLElement[];
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    // Se o ecrã crescer até ao desktop com o menu aberto, fecha-o.
    const mq = window.matchMedia('(min-width: 1280px)');
    const onMq = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onMq);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      mq.removeEventListener('change', onMq);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const overlay = route.name === 'home' && !scrolled && !open;
  const isActive = (name: NavName) => route.name === name || (name === 'accommodation' && route.name === 'room');
  const mk = (name: NavName, label: string) => ({name, to: href({name}), label, active: isActive(name)});

  // Desktop: cinco ligações principais (sem FAQ). Menu mobile: lista completa.
  const main = [
    mk('accommodation', t.common.nav.accommodation),
    mk('experiences', t.common.nav.experiences),
    mk('services', t.common.nav.services),
    mk('story', t.common.nav.story),
    mk('location', t.common.nav.location),
  ];
  const more = [mk('faq', t.common.nav.faq), mk('reviews', t.common.nav.reviews), mk('booking', t.common.nav.booking)];

  return (
    <header className={`sticky top-0 z-40 border-b transition-colors duration-300 ${overlay ? 'border-transparent bg-transparent' : 'border-sand bg-ivory'}`} data-overlay={overlay}>
      <Container className="flex h-16 items-center justify-between gap-6 md:h-20">
        <Link to={href({name: 'home'})} className={`flex items-center gap-3 whitespace-nowrap font-serif text-[1.45rem] font-medium leading-none tracking-tight transition-colors md:text-[1.45rem] ${overlay ? 'text-white' : 'text-forest'}`} aria-label={`${BRAND.name}: ${t.common.nav.home}`}>
          <img src="/images/logo-horizonte.png" alt="" width={48} height={48} className="h-10 w-10 shrink-0 md:h-12 md:w-12" />
          {BRAND.name}
        </Link>

        <nav aria-label={t.common.nav.main} className="hidden items-center gap-4 xl:flex 2xl:gap-7">
          {main.map((l) => (
            <Link
              key={l.name}
              to={l.to}
              aria-current={l.active ? 'page' : undefined}
              className={`relative whitespace-nowrap py-2 text-[0.75rem] font-medium uppercase tracking-[0.07em] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-earth after:transition-transform ${
                overlay
                  ? `text-white after:bg-white ${l.active ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`
                  : l.active
                    ? 'text-forest after:scale-x-100'
                    : 'text-ink after:scale-x-0 hover:text-forest hover:after:scale-x-100'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-5">
          <div className="hidden items-center gap-4 xl:flex">
            <LanguageSelector tone={overlay ? 'light' : 'dark'} />
            <WhatsAppCTA variant="header" className={overlay ? '!border-white/80 !bg-transparent !text-white hover:!bg-white hover:!text-forest' : ''} />
          </div>
          <button
            ref={button}
            type="button"
            className={`-mr-2 flex h-11 w-11 items-center justify-center transition-colors xl:hidden ${overlay ? 'text-white' : 'text-forest'}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.common.menu.close : t.common.menu.open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
          </button>
        </div>
      </Container>

      {open ? (
        <div
          id="mobile-menu"
          ref={drawer}
          role="dialog"
          aria-modal="true"
          aria-label={t.common.nav.main}
          className="menu-in fixed inset-x-0 bottom-0 top-16 z-50 flex flex-col overflow-y-auto bg-ivory md:top-20 xl:hidden"
        >
          <nav aria-label={t.common.nav.main} className="px-6 pt-4">
            <ul>
              <li>
                <Link to={href({name: 'home'})} aria-current={route.name === 'home' ? 'page' : undefined} className="flex items-baseline justify-between border-b border-sand py-4 font-serif text-[2rem] leading-none text-forest">
                  {t.common.nav.home}
                </Link>
              </li>
              {main.map((l) => (
                <li key={l.name}>
                  <Link to={l.to} aria-current={l.active ? 'page' : undefined} className={`flex items-baseline justify-between border-b border-sand py-4 font-serif text-[2rem] leading-none ${l.active ? 'text-earth' : 'text-forest'}`}>
                    {l.label}
                    {l.active ? <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-earth" /> : null}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-x-6">
              {more.map((l) => (
                <li key={l.name}>
                  <Link to={l.to} aria-current={l.active ? 'page' : undefined} className={`inline-flex min-h-11 items-center text-[0.8rem] font-medium uppercase tracking-[0.12em] ${l.active ? 'text-earth' : 'text-ink'}`}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto space-y-5 border-t border-sand bg-sand/40 px-6 pb-8 pt-6">
            <div className="flex items-center justify-between">
              <span className="eyebrow">{t.common.language.label}</span>
              <LanguageSelector />
            </div>
            <WhatsAppCTA variant="sticky" />
          </div>
        </div>
      ) : null}
    </header>
  );
}
