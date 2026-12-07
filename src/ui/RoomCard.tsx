import type {Room} from '../data/accommodation/rooms';
import {formatPrice, useI18n} from '../lib/i18n';
import {useRouter} from '../lib/router';
import {Link} from '../lib/router';
import {Button} from './Button';
import {ContentSlot} from './ContentSlot';
import {Picture} from './Picture';
import {WhatsAppCTA} from './WhatsAppCTA';

/** Linha "etiqueta: valor" com valor por confirmar quando vazio. */
function Fact({label, value}: {label: string; value: string | null}) {
  const {t} = useI18n();
  return (
    <div className="flex justify-between gap-4 border-b border-sand py-2 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right">{value ? value : <span className="text-muted">{t.common.placeholder.notSet}</span>}</dd>
    </div>
  );
}

export function RoomCard({room}: {room: Room}) {
  const {lang, t} = useI18n();
  const {href} = useRouter();
  const text = t.rooms[room.id];
  const detail = href({name: 'room', slug: room.slug});
  const amenities = (room.amenities.value ?? []).map((a) => t.amenities[a] ?? a);

  return (
    <article className="flex flex-col border border-sand bg-white" data-room={room.id}>
      <Link to={detail} aria-label={text.name} tabIndex={-1}>
        <Picture image={room.image} ratio="aspect-[3/2]" label={`C1 · ${t.slots.photo}`} />
      </Link>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-3xl">
          <Link to={detail} className="hover:underline underline-offset-4">
            {text.name}
          </Link>
        </h3>

        <div className="mt-3" data-price-verified={room.price.verified}>
          {room.price.amount !== null ? (
            <p className="text-lg">
              <span className="font-serif text-3xl text-forest">{formatPrice(room.price.amount, lang, room.price.currency)}</span>{' '}
              <span className="text-muted">/ {t.accommodation.perNight}</span>
            </p>
          ) : (
            <p className="text-muted">{t.common.placeholder.notSet}</p>
          )}
          {!room.price.verified ? <p className="mt-1 text-xs text-muted">{t.accommodation.provisionalPrice}</p> : null}
        </div>

        <ContentSlot value={text.description} label={t.accommodation.description} compact className="mt-4" />

        <dl className="mt-4">
          <Fact label={t.accommodation.capacity} value={room.capacity.value !== null ? `${room.capacity.value} ${t.accommodation.guests}` : null} />
          <Fact label={t.accommodation.bedConfiguration} value={text.bedConfiguration || null} />
          <Fact label={t.accommodation.amenities} value={amenities.length ? amenities.join(', ') : null} />
        </dl>

        <div className="mt-auto flex flex-col gap-3 pt-6">
          <Button to={detail} variant="primary">
            {t.common.cta.viewDetails}
          </Button>
          <WhatsAppCTA variant="room" roomId={room.id} />
        </div>
      </div>
    </article>
  );
}
