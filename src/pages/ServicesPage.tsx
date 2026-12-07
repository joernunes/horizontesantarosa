import {SERVICE_ITEMS} from '../data/services/catalog';
import {useI18n} from '../lib/i18n';
import {useRouter} from '../lib/router';
import {isVisible} from '../lib/visibility';
import {Container} from '../ui/Container';
import {ContentSlot} from '../ui/ContentSlot';
import {DevBanner} from '../ui/DevBanner';
import {PageCta} from '../ui/PageCta';
import {PageHeader} from '../ui/PageHeader';
import {ServiceCard} from '../ui/ServiceCard';

/** Serviços: a disponibilidade vem de data/services/catalog.ts. Só "confirmed" é mostrado como disponível. */
export function ServicesPage() {
  const {t} = useI18n();
  const {href} = useRouter();
  const visible = SERVICE_ITEMS.filter((s) => isVisible(s.status));
  return (
    <>
      <PageHeader title={t.servicesPage.title} eyebrow={t.servicesPage.eyebrow}>
        <ContentSlot value={t.content.servicesPage.intro} label={t.slots.intro} className="text-lg" />
      </PageHeader>
      <DevBanner />
      <Container className="mt-10">
        {visible.length ? (
          <div className="grid gap-6 md:grid-cols-2">
            {visible.map((s) => (
              <ServiceCard key={s.id} item={s} />
            ))}
          </div>
        ) : (
          <p data-empty="services" role="note" className="border border-dashed border-sand bg-white/60 px-5 py-8 text-center text-sm text-muted">
            {t.servicesPage.emptyState}
          </p>
        )}
      </Container>
      <PageCta title={t.home.finalCta.title} text={t.home.finalCta.text} topic={t.servicesPage.title} label={t.common.cta.contactWhatsApp} secondary={{to: href({name: 'accommodation'}), label: t.common.cta.exploreAccommodation}} />
    </>
  );
}
