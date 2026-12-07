import {Link, useRouter} from '../lib/router';
import {useI18n} from '../lib/i18n';
import {BRAND, CONTACT} from '../config/brand';
import {Container} from '../ui/Container';

export function Footer() {
  const {t} = useI18n();
  const {href} = useRouter();
  const hasContact = Boolean(CONTACT.email || CONTACT.phone || CONTACT.addressLines.length);
  return (
    <footer className="mt-24 bg-forest text-ivory">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl">{BRAND.name}</p>
          <p className="mt-3 max-w-xs text-sm text-sand">{t.common.footer.tagline}</p>
        </div>
        <nav aria-label={t.common.footer.navTitle}>
          <p className="eyebrow !text-sand">{t.common.footer.navTitle}</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 text-sm">
            {([
              ['home', t.common.nav.home],
              ['accommodation', t.common.nav.accommodation],
              ['experiences', t.common.nav.experiences],
              ['services', t.common.nav.services],
              ['story', t.common.nav.story],
              ['location', t.common.nav.location],
              ['faq', t.common.nav.faq],
              ['reviews', t.common.nav.reviews],
              ['booking', t.common.nav.booking],
            ] as const).map(([name, label]) => (
              <li key={name}>
                <Link to={href({name})} className="inline-block py-1.5 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow !text-sand">{t.common.footer.contactTitle}</p>
          {hasContact ? (
            <address className="mt-4 space-y-1 text-sm not-italic">
              {CONTACT.addressLines.map((l) => (
                <p key={l}>{l}</p>
              ))}
              {CONTACT.phone ? <p>{CONTACT.phone}</p> : null}
              {CONTACT.email ? (
                <p>
                  <a href={`mailto:${CONTACT.email}`} className="hover:underline">
                    {CONTACT.email}
                  </a>
                </p>
              ) : null}
            </address>
          ) : (
            <p className="mt-4 text-sm text-sand" data-placeholder="contact">
              {t.common.footer.contactPending}
            </p>
          )}
          <p className="eyebrow !text-sand mt-8">{t.common.footer.socialTitle}</p>
          <p className="mt-3 text-sm text-sand" data-placeholder="social">
            {t.common.footer.socialPending}
          </p>
        </div>
      </Container>
      <div className="border-t border-ivory/15">
        <Container className="py-5 pb-24 text-xs text-sand md:pb-5">
          © {new Date().getFullYear()} {BRAND.name}. {t.common.footer.rights}
        </Container>
      </div>
    </footer>
  );
}
