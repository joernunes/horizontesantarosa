import type {ReactNode} from 'react';
import {CONTACT} from '../config/brand';
import {LOCATION} from '../config/location';
import {useI18n} from '../lib/i18n';
import {Button} from '../ui/Button';
import {Container} from '../ui/Container';
import {ContentSlot} from '../ui/ContentSlot';
import {MapEmbed} from '../ui/MapEmbed';
import {PageCta} from '../ui/PageCta';
import {PageHeader} from '../ui/PageHeader';

function Block({id, title, children}: {id: string; title: string; children: ReactNode}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-sand py-8">
      <h2 id={`${id}-title`} className="mb-4 text-3xl md:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Fact({label, children}: {label: string; children: ReactNode}) {
  return (
    <div className="flex justify-between gap-4 border-b border-sand py-2 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right">{children}</dd>
    </div>
  );
}

/** Localização e chegada: tudo vem de config/location.ts, config/brand.ts (CONTACT) e locales/content. Nada inventado. */
export function LocationPage() {
  const {t} = useI18n();
  const l = t.location;
  const c = t.content.location;
  const notSet = <span className="text-muted">[{t.common.placeholder.notSet}]</span>;
  const coords = LOCATION.coordinates.verified && LOCATION.coordinates.lat !== null && LOCATION.coordinates.lng !== null ? `${LOCATION.coordinates.lat}, ${LOCATION.coordinates.lng}` : null;
  const transfer = LOCATION.transfer.verified && LOCATION.transfer.available !== null ? (LOCATION.transfer.available ? l.transfer.yes : l.transfer.no) : l.transfer.unknown;
  const hasContact = Boolean(CONTACT.email || CONTACT.phone || CONTACT.addressLines.length);

  return (
    <>
      <PageHeader title={l.title} eyebrow={l.eyebrow} />
      <Container className="mt-10">
        <Block id="destination" title={l.sections.destination}>
          <ContentSlot value={c.destination} label={t.slots.locationInfo} className="max-w-3xl text-lg" />
        </Block>

        <Block id="property" title={l.sections.property}>
          <dl className="max-w-xl">
            <Fact label={l.fields.address}>
              {CONTACT.addressLines.length ? CONTACT.addressLines.map((x) => <span key={x} className="block">{x}</span>) : notSet}
            </Fact>
            <Fact label={l.fields.coordinates}>{coords ?? notSet}</Fact>
          </dl>
          <div className="mt-4">
            <ContentSlot value={c.property} label={t.slots.locationInfo} compact className="max-w-xl" />
          </div>
          {LOCATION.mapsUrl ? (
            <div className="mt-4">
              <Button href={LOCATION.mapsUrl} variant="secondary">
                {l.map.open}
              </Button>
            </div>
          ) : null}
        </Block>

        <Block id="map" title={l.sections.map}>
          <MapEmbed />
        </Block>

        <Block id="arrival" title={l.sections.arrival}>
          <ContentSlot value={c.arrival} label={t.slots.locationInfo} className="max-w-3xl" />
        </Block>

        <Block id="airport" title={l.sections.airport}>
          <dl className="max-w-xl">
            <Fact label={l.fields.airport}>{LOCATION.airportName || notSet}</Fact>
            <Fact label={l.fields.transfer}>{transfer}</Fact>
            <Fact label={l.fields.travelTime}>{LOCATION.estimatedTravelMinutes !== null ? `${LOCATION.estimatedTravelMinutes} ${l.fields.minutes}` : notSet}</Fact>
          </dl>
          <div className="mt-4">
            <ContentSlot value={c.airport} label={t.slots.locationInfo} compact className="max-w-xl" />
          </div>
        </Block>

        <Block id="transport" title={l.sections.transport}>
          <ContentSlot value={c.transport} label={t.slots.locationInfo} className="max-w-3xl" />
        </Block>

        <Block id="contact" title={l.sections.contact}>
          {hasContact ? (
            <address className="space-y-1 text-base not-italic">
              {CONTACT.addressLines.map((x) => (
                <p key={x}>{x}</p>
              ))}
              {CONTACT.phone ? <p>{CONTACT.phone}</p> : null}
              {CONTACT.email ? (
                <p>
                  <a href={`mailto:${CONTACT.email}`} className="underline underline-offset-4">
                    {CONTACT.email}
                  </a>
                </p>
              ) : null}
            </address>
          ) : (
            <p data-placeholder="contact" className="text-sm uppercase tracking-wide text-muted">
              [{l.contactPending}]
            </p>
          )}
        </Block>
      </Container>

      <PageCta title={l.cta.title} text={l.cta.text} topic={l.title} label={t.common.cta.contactWhatsApp} />
    </>
  );
}
