import type {ReactNode} from 'react';
import {getRelatedRooms, getRoomBySlug} from '../data/accommodation/rooms';
import {formatPrice, useI18n} from '../lib/i18n';
import {useRouter} from '../lib/router';
import {Breadcrumbs} from '../ui/Breadcrumbs';
import {Button} from '../ui/Button';
import {Container} from '../ui/Container';
import {ContentSlot} from '../ui/ContentSlot';
import {Gallery} from '../ui/Gallery';
import {RoomCard} from '../ui/RoomCard';
import {WhatsAppCTA} from '../ui/WhatsAppCTA';
import {NotFoundPage} from './NotFoundPage';

function Block({title, children}: {title: string; children: ReactNode}) {
  return (
    <section className="border-t border-sand py-6">
      <h2 className="mb-3 text-3xl">{title}</h2>
      {children}
    </section>
  );
}

/** Lista de itens ou slot por preencher quando não há itens confirmados. */
function ItemsOrSlot({items, label}: {items: string[]; label: string}) {
  if (!items.length) return <ContentSlot label={label} compact />;
  return (
    <ul className="list-disc space-y-1 pl-5">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

/** C. Modelo de página de detalhe do quarto: todos os campos factuais vêm dos dados/locales. */
export function RoomPage({slug}: {slug: string}) {
  const {lang, t} = useI18n();
  const {href} = useRouter();
  const room = getRoomBySlug(slug);
  if (!room) return <NotFoundPage />;
  const text = t.rooms[room.id];
  const amenities = (room.amenities.value ?? []).map((a) => t.amenities[a] ?? a);
  const included = (room.includedServices.value ?? []).map((s) => t.services[s].name);
  const additional = (room.additionalServices.value ?? []).map((s) => t.services[s].name);

  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs
        items={[
          {label: t.common.nav.home, to: href({name: 'home'})},
          {label: t.accommodation.title, to: href({name: 'accommodation'})},
          {label: text.name},
        ]}
      />
      <h1 className="mt-8 text-5xl md:text-6xl">{text.name}</h1>

      <div className="mt-8">
        <h2 className="sr-only">{t.roomDetail.gallery}</h2>
        <Gallery main={room.image} images={room.gallery} />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <div>
          <Block title={t.accommodation.description}>
            <ContentSlot value={text.description} label={t.accommodation.description} />
          </Block>

          <Block title={t.roomDetail.capacityAndBeds}>
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted">{t.accommodation.capacity}</dt>
                <dd className="mt-1">{room.capacity.value !== null ? `${room.capacity.value} ${t.accommodation.guests}` : t.common.placeholder.notSet}</dd>
              </div>
              <div>
                <dt className="text-muted">{t.accommodation.bedConfiguration}</dt>
                <dd className="mt-1">{text.bedConfiguration || t.common.placeholder.notSet}</dd>
              </div>
            </dl>
          </Block>

          <Block title={t.roomDetail.amenities}>
            <ItemsOrSlot items={amenities} label={t.roomDetail.amenities} />
          </Block>
          <Block title={t.roomDetail.includedServices}>
            <ItemsOrSlot items={included} label={t.roomDetail.includedServices} />
          </Block>
          <Block title={t.roomDetail.additionalServices}>
            <ItemsOrSlot items={additional} label={t.roomDetail.additionalServices} />
          </Block>
          <Block title={t.roomDetail.practical}>
            <ContentSlot value={t.roomDetail.practicalBody} label={t.roomDetail.practical} />
          </Block>
        </div>

        <aside className="h-fit border border-sand bg-white p-6 lg:sticky lg:top-28" aria-labelledby="enquire-title">
          <h2 className="sr-only">{t.roomDetail.price}</h2>
          {room.price.amount !== null ? (
            <p>
              <span className="font-serif text-5xl text-forest">{formatPrice(room.price.amount, lang, room.price.currency)}</span>{' '}
              <span className="text-muted">/ {t.accommodation.perNight}</span>
            </p>
          ) : (
            <p className="text-muted">{t.common.placeholder.notSet}</p>
          )}
          {!room.price.verified ? <p className="mt-1 text-xs text-muted">{t.accommodation.provisionalPrice}</p> : null}
          <h2 id="enquire-title" className="mt-6 text-2xl">
            {t.roomDetail.enquire}
          </h2>
          <p className="mt-2 text-sm text-muted">{t.roomDetail.enquireText}</p>
          <div className="mt-5 flex flex-col gap-3">
            <Button to={`${href({name: 'booking'})}?room=${room.id}`}>{t.common.cta.preBook}</Button>
            <WhatsAppCTA variant="room" roomId={room.id} />
          </div>
        </aside>
      </div>

      <section className="mt-16" aria-labelledby="related-title">
        <h2 id="related-title" className="text-4xl">
          {t.roomDetail.related}
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {getRelatedRooms(room.id).map((r) => (
            <RoomCard key={r.id} room={r} />
          ))}
        </div>
      </section>
    </Container>
  );
}
