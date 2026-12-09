import { useLanguage } from '../context/LanguageContext';
import { ROOMS, WHATSAPP_NUMBER, type RoomId } from '../config';
import Eyebrow from './Eyebrow';

const COMMON = ['wifi', 'hotWater', 'breakfast'];

/** Página Alojamento: introdução centrada, quartos alternados imagem/texto, "inclui" e dados. */
export default function AccommodationPage() {
  const { lang, t, tr } = useLanguage();
  const ids = Object.keys(ROOMS) as RoomId[];
  const prices = ids.map((i) => ROOMS[i].price);
  const caps = ids.map((i) => ROOMS[i].capacity);

  const enquire = (name: string) => {
    const text = tr(
      `Olá! Gostaria de saber mais sobre: ${name}.`,
      `Hello! I would like to know more about: ${name}.`,
      `Bonjour ! J’aimerais en savoir plus sur : ${name}.`,
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const facts = [
    [tr('Localização', 'Location', 'Localisation'), tr('Santa Rosa, ilha do Príncipe', 'Santa Rosa, Príncipe Island', 'Santa Rosa, île de Príncipe')],
    [tr('Check-in', 'Check-in', 'Arrivée'), tr('Entre as 15:00 e as 20:00', 'Between 15:00 and 20:00', 'Entre 15h00 et 20h00')],
    [tr('Check-out', 'Check-out', 'Départ'), tr('Até às 11:00', 'By 11:00', 'Avant 11h00')],
    [tr('Tipos de quarto', 'Room types', 'Types de chambre'), String(ids.length)],
    [tr('Capacidade', 'Capacity', 'Capacité'), `${Math.min(...caps)}–${Math.max(...caps)} ${tr('hóspedes', 'guests', 'personnes')}`],
    [tr('Preços', 'Rates', 'Tarifs'), `${Math.min(...prices)}–${Math.max(...prices)} € ${t('accom.perNight')}`],
  ];

  return (
    <>
      {/* Sub-navegação */}
      <div className="border-b border-stone-200 bg-stone-50 pt-[4.5rem] md:pt-20">
        <ul className="mx-auto flex max-w-7xl gap-6 overflow-x-auto whitespace-nowrap px-5 py-4 text-sm md:justify-center md:gap-8" aria-label={t('nav.accommodation')}>
          <li className="font-semibold text-stone-900">{tr('Horizonte', 'Horizonte', 'Horizonte')} ›</li>
          {ids.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className="text-stone-600 hover:text-forest hover:underline hover:underline-offset-4">{ROOMS[id].name[lang]}</a>
            </li>
          ))}
        </ul>
      </div>

      {/* Introdução */}
      <section className="bg-stone-50 pb-20 pt-14 text-center md:pb-28 md:pt-20">
        <div className="mx-auto max-w-3xl px-5">
          <div className="flex justify-center"><Eyebrow>{tr('Alojamento', 'Accommodation', 'Hébergement')}</Eyebrow></div>
          <h1 className="mt-6 text-4xl text-stone-900 md:text-6xl">
            {tr('Horizonte Santa Rosa: encontre o seu lugar para ficar', 'Horizonte Santa Rosa: find your place to stay', 'Horizonte Santa Rosa : trouvez votre place pour séjourner')}
          </h1>
          <p className="mt-8 font-light leading-relaxed text-stone-600 md:text-lg">
            {tr(
              'Quatro opções de quarto em Santa Rosa, na ilha do Príncipe, todas com pequeno-almoço caseiro, Wi-Fi e água quente. Escolha a que melhor se adapta à sua estadia.',
              'Four room options in Santa Rosa, on Príncipe Island, all with homemade breakfast, Wi-Fi and hot water. Choose the one that best suits your stay.',
              'Quatre options de chambre à Santa Rosa, sur l’île de Príncipe, toutes avec petit-déjeuner maison, Wi-Fi et eau chaude. Choisissez celle qui convient le mieux à votre séjour.',
            )}
          </p>
        </div>
      </section>

      {/* Quartos */}
      <section className="bg-white">
        {ids.map((id, i) => {
          const room = ROOMS[id];
          const extras = room.amenities.filter((a) => !COMMON.includes(a));
          return (
            <article key={id} id={id} className="mx-auto grid max-w-7xl scroll-mt-32 items-center gap-8 px-5 py-14 sm:px-8 md:grid-cols-2 md:gap-16 md:py-20">
              <div className={i % 2 ? 'md:order-2' : ''}>
                <div role="img" aria-label={tr('Fotografia do quarto por fornecer', 'Room photo to be provided', 'Photo de la chambre à fournir')}
                  className="flex aspect-[4/3] w-full items-center justify-center border border-stone-200 bg-stone-100 px-6 text-center text-xs uppercase tracking-[0.18em] text-stone-500">
                  {tr('Fotografia do quarto por fornecer', 'Room photo to be provided', 'Photo de la chambre à fournir')}
                </div>
              </div>
              <div>
                <h2 className="text-3xl text-stone-900 md:text-5xl">{room.name[lang]}</h2>
                <p className="mt-6 text-stone-700">{t('accom.capacity').replace('{n}', String(room.capacity))}</p>
                <p className="mt-1 font-serif text-3xl text-forest">
                  {room.price}€ <span className="font-sans text-xs text-stone-500">{t('accom.perNight')}</span>
                </p>
                <p className="mt-5 text-sm font-light leading-relaxed text-stone-600">
                  {tr('Pequeno-almoço caseiro, Wi-Fi e água quente incluídos.', 'Homemade breakfast, Wi-Fi and hot water included.', 'Petit-déjeuner maison, Wi-Fi et eau chaude inclus.')}
                  {extras.length > 0 && ' ' + tr('Inclui ainda: ', 'Also includes: ', 'Comprend aussi : ') + extras.map((a) => t(`amenity.${a}`).toLowerCase()).join(', ') + '.'}
                </p>
                <button type="button" onClick={() => enquire(room.name[lang])}
                  className="mt-8 border border-stone-800 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-stone-900 transition-colors hover:bg-stone-900 hover:text-white">
                  {tr('Perguntar por este quarto', 'Enquire About This Room', 'Se renseigner sur cette chambre')}
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Todas as estadias incluem */}
      <section className="bg-stone-50 py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="text-3xl text-stone-900 md:text-5xl">{tr('Todas as estadias incluem:', 'All stays include:', 'Tous les séjours comprennent :')}</h2>
          <ul className="mx-auto mt-10 inline-block list-disc space-y-3 pl-5 text-left font-light text-stone-700">
            {COMMON.map((a) => <li key={a}>{t(`amenity.${a}`)}</li>)}
          </ul>
        </div>
      </section>

      {/* Dados */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h3 className="text-center text-3xl text-stone-900 md:text-4xl">{tr('Dados da casa e dos quartos', 'House and room details', 'Informations sur la maison et les chambres')}</h3>
          <dl className="mt-10 grid gap-x-16 border-t border-stone-200 md:grid-cols-2">
            {facts.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-6 border-b border-stone-200 py-4">
                <dt className="text-sm text-stone-500">{k}</dt>
                <dd className="text-right text-stone-900">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
