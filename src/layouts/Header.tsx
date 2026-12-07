import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {Link, useRouter} from '../lib/router';
import {useI18n} from '../lib/i18n';
import {BRAND} from '../config/brand';
import {Container} from '../ui/Container';
import {LanguageSelector} from '../ui/LanguageSelector';
import {WhatsAppCTA} from '../ui/WhatsAppCTA';

type NavName = 'accommodation' | 'experiences' | 'services' | 'story' | 'location' | 'faq';

export function Header() {
  const {t} = useI18n();
  const {href, route} = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [route]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const mk = (name: NavName, label: string) => ({
    to: href({name}),
    label,
    active: route.name === name || (name === 'accommodation' && route.name === 'room'),
  });
  const links = [
    mk('accommodation', t.common.nav.accommodation),
    mk('experiences', t.common.nav.experiences),
    mk('services', t.common.nav.services),
    mk('story', t.common.nav.story),
    mk('location', t.common.nav.location),
    mk('faq', t.common.nav.faq),
  ];

  const drawerLink = 'border-b border-sand py-3 font-serif text-3xl text-forest';

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-ivory">
      <Container className="flex h-16 items-center justify-between gap-4 md:h-20">
        <Link to={href({name: 'home'})} className="whitespace-nowrap font-serif text-xl font-medium leading-none text-forest sm:text-2xl md:text-3xl" aria-label={`${BRAND.name}: ${t.common.nav.home}`}>
          {BRAND.name}
        </Link>

        <nav aria-label={t.common.nav.main} className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map((l) => (
            <Link key={l.to} to={l.to} aria-current={l.active ? 'page' : undefined} className={`text-sm font-medium underline-offset-8 hover:underline ${l.active ? 'text-forest underline decoration-earth decoration-2' : 'text-ink'}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 md:gap-4">
          <LanguageSelector />
          <div className="hidden lg:block">
            <WhatsAppCTA variant="header" />
          </div>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center text-forest lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            aria-label={open ? t.common.menu.close : t.common.menu.open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      {open ? (
        <div id="mobile-drawer" role="dialog" aria-modal="true" aria-label={t.common.nav.main} className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto bg-ivory md:top-20 lg:hidden">
          <nav className="flex flex-col px-5 py-4">
            <Link to={href({name: 'home'})} className={drawerLink}>
              {t.common.nav.home}
            </Link>
            {links.map((l) => (
              <Link key={l.to} to={l.to} aria-current={l.active ? 'page' : undefined} className={drawerLink}>
                {l.label}
              </Link>
            ))}
            <Link to={href({name: 'booking'})} aria-current={route.name === 'booking' ? 'page' : undefined} className={drawerLink}>
              {t.common.nav.booking}
            </Link>
          </nav>
          <div className="px-5 pb-10 pt-2">
            <WhatsAppCTA variant="sticky" />
          </div>
        </div>
      ) : null}
    </header>
  );
}
