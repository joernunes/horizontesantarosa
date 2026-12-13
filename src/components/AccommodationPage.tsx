import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ROOMS, type RoomId } from '../config';
import { pagePath, homePath } from '../lib/pages';
import RoomCarousel from './RoomCarousel';
import Eyebrow from './Eyebrow';

const COMMON = ['wifi', 'hotWater', 'breakfast'];

/** Página Alojamento: introdução centrada, quartos alternados imagem/texto, "inclui" e dados. */
export default function AccommodationPage() {
  // A página é desenhada por JS: o scroll nativo para #quarto falha, por isso fazemos aqui.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
    return () => window.clearTimeout(t);
  }, []);

  const { lang, t, tr } = useLanguage();
  const ids = Object.keys(ROOMS) as RoomId[];

  // Fotografias por tipo de quarto (as variantes "+ Transfer" e "+ Assistência Médica" usam as do quarto base). A primeira é a principal.
  const standardPhotos = [
    { src: '/images/quarto-standard.jpg', alt: tr('Cama de casal com colcha azul estampada e cabeceira de madeira', 'Double bed with a blue patterned bedspread and wooden headboard', 'Lit double avec couvre-lit bleu à motifs et tête de lit en bois') },
  ];
  const superiorPhotos = [
    { src: '/images/quarto-superior.jpg', alt: tr('Cama de casal com cabeceira de madeira e almofadas estampadas', 'Double bed with wooden headboard and patterned cushions', 'Lit double avec tête de lit en bois et coussins à motifs') },
    { src: '/images/quarto-cama-1.jpg', alt: tr('Cama de casal com almofadas estampadas junto a uma janela de portadas verdes', 'Double bed with patterned cushions beside a green-shuttered window', 'Lit double avec coussins à motifs près d’une fenêtre à volets verts') },
    { src: '/images/quarto-cama-2.jpg', alt: tr('Quarto com cama de casal e cabeceira de madeira', 'Room with a double bed and wooden headboard', 'Chambre avec lit double et tête de lit en bois') },
    { src: '/images/quarto-candeeiro.jpg', alt: tr('Quarto com candeeiro de parede e teto de madeira', 'Room with a wall light and wooden ceiling', 'Chambre avec applique murale et plafond en bois') },
    { src: '/images/quarto-porta-aberta.jpg', alt: tr('Quarto com a porta aberta para o jardim', 'Room with the door open to the garden', 'Chambre dont la porte s’ouvre sur le jardin') },
  ];
  const roomPhotos: Record<RoomId, typeof standardPhotos> = { standard: standardPhotos, transfer: standardPhotos, large: superiorPhotos, premium: superiorPhotos };
  const prices = ids.map((i) => ROOMS[i].price);
  const caps = ids.map((i) => ROOMS[i].capacity);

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
        <ul className="mx-auto flex max-w-7xl gap-6 overflow-x-auto whitespace-nowrap px-5 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden text-sm xl:justify-center md:gap-8" aria-label={t('nav.accommodation')}>
          <li className="font-semibold text-stone-900"><a href={homePath(lang)} className="hover:text-forest hover:underline hover:underline-offset-4">{tr('Horizonte', 'Horizonte', 'Horizonte')}</a> ›</li>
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
          <h1 className="mt-6 text-3xl text-stone-900 sm:text-4xl md:text-6xl">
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
            <article key={id} id={id} className="mx-auto grid max-w-7xl scroll-mt-32 grid-cols-[minmax(0,1fr)] items-center gap-8 px-5 py-14 sm:px-8 md:grid-cols-2 md:gap-12 md:py-20 lg:gap-16">
              <div className={i % 2 ? 'md:order-2' : ''}>
                <RoomCarousel photos={roomPhotos[id]} />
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
                <a href={`${pagePath('plan', lang)}?room=${id}#reservar`}
                  className="mt-8 inline-block bg-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-emerald-900">
                  {tr('Reservar este quarto', 'Reserve This Room', 'Réserver cette chambre')}
                </a>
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
          <dl className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-16 border-t border-stone-200 md:grid-cols-2">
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
