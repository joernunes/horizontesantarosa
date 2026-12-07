import {ROOMS} from '../data/accommodation/rooms';
import {formatPrice, useI18n} from '../lib/i18n';
import {Link, useRouter} from '../lib/router';
import {Breadcrumbs} from '../ui/Breadcrumbs';
import {Container} from '../ui/Container';
import {ContentSlot} from '../ui/ContentSlot';
import {RoomCard} from '../ui/RoomCard';
import {SectionHeading} from '../ui/SectionHeading';
import {WhatsAppCTA} from '../ui/WhatsAppCTA';

/** B. Visão geral do alojamento: cartões + tabela de comparação (só factos dos dados; vazio = por confirmar). */
export function AccommodationPage() {
  const {lang, t} = useI18n();
  const {href} = useRouter();
  const na = <span className="text-muted">{t.common.placeholder.notSet}</span>;
  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{label: t.common.nav.home, to: href({name: 'home'})}, {label: t.accommodation.title}]} />
      <SectionHeading as="h1" eyebrow={t.accommodation.eyebrow} title={t.accommodation.title} className="mt-8">
        <ContentSlot value={t.accommodation.intro} compact />
      </SectionHeading>
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {ROOMS.map((r) => (
          <RoomCard key={r.id} room={r} />
        ))}
      </div>

      <section className="mt-16" aria-labelledby="compare-title">
        <h2 id="compare-title" className="text-4xl">
          {t.accommodation.compareTitle}
        </h2>
        <div className="mt-6 overflow-x-auto border border-sand bg-white">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-sand text-muted">
                <th scope="col" className="p-3 font-medium">{t.accommodation.room}</th>
                <th scope="col" className="p-3 font-medium">{t.accommodation.price}</th>
                <th scope="col" className="p-3 font-medium">{t.accommodation.capacity}</th>
                <th scope="col" className="p-3 font-medium">{t.accommodation.bedConfiguration}</th>
                <th scope="col" className="p-3 font-medium">{t.accommodation.amenities}</th>
              </tr>
            </thead>
            <tbody>
              {ROOMS.map((r) => {
                const text = t.rooms[r.id];
                const amenities = (r.amenities.value ?? []).map((a) => t.amenities[a] ?? a).join(', ');
                return (
                  <tr key={r.id} className="border-b border-sand last:border-b-0 align-top">
                    <th scope="row" className="p-3 font-serif text-xl font-medium">
                      <Link to={href({name: 'room', slug: r.slug})} className="hover:underline">
                        {text.name}
                      </Link>
                    </th>
                    <td className="p-3">{r.price.amount !== null ? `${formatPrice(r.price.amount, lang, r.price.currency)} / ${t.accommodation.perNight}` : na}</td>
                    <td className="p-3">{r.capacity.value !== null ? `${r.capacity.value} ${t.accommodation.guests}` : na}</td>
                    <td className="p-3">{text.bedConfiguration || na}</td>
                    <td className="p-3">{amenities || na}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-8 flex flex-col items-start gap-3">
          <p className="max-w-xl text-muted">{t.accommodation.compareHelp}</p>
          <WhatsAppCTA variant="inline" topic={t.accommodation.title} />
        </div>
      </section>
    </Container>
  );
}
