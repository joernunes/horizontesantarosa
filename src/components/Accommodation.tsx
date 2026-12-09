import { useLanguage } from '../context/LanguageContext';
import { ROOMS, WHATSAPP_NUMBER, type RoomId } from '../config';
import Eyebrow from './Eyebrow';

/** 03 — The Accommodation: apresentação editorial, sem tabela de preços nem cartões. */
export default function Accommodation() {
  const { lang, t, tr } = useLanguage();
  const ids = Object.keys(ROOMS) as RoomId[];

  const enquire = (name: string) => {
    const text = tr(
      `Olá! Gostaria de saber mais sobre: ${name}.`,
      `Hello! I would like to know more about: ${name}.`,
      `Bonjour ! J’aimerais en savoir plus sur : ${name}.`,
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="alojamento" className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <Eyebrow>{tr('Alojamento', 'Accommodation', 'Hébergement')}</Eyebrow>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-6xl">
            {tr('Um espaço para descansar depois de descobrir o Príncipe.', 'A welcoming space to rest after a day discovering Príncipe.', 'Un espace accueillant pour se reposer après une journée à Príncipe.')}
          </h2>
          <p className="mt-5 font-light leading-relaxed text-stone-600 md:text-lg">{t('accom.subtitle')}</p>
        </div>

        <ul className="mt-14 border-t border-sand">
          {ids.map((id, i) => {
            const room = ROOMS[id];
            return (
              <li key={id} className="grid gap-6 border-b border-sand py-10 md:grid-cols-12 md:gap-10">
                <p className="font-serif text-5xl text-earth/70 md:col-span-1">{String(i + 1).padStart(2, '0')}</p>
                <div className="md:col-span-4">
                  <h3 className="text-3xl text-stone-900 md:text-4xl">{room.name[lang]}</h3>
                  <p className="mt-2 text-sm text-stone-500">
                    {t('accom.capacity').replace('{n}', String(room.capacity))}
                  </p>
                </div>
                <ul className="space-y-1.5 text-sm font-light text-stone-700 md:col-span-4">
                  {room.amenities.map((a) => (
                    <li key={a} className="flex items-center gap-2.5">
                      <span className="h-px w-4 bg-earth/70" />
                      {t(`amenity.${a}`)}
                    </li>
                  ))}
                </ul>
                <div className="flex items-end justify-between gap-4 md:col-span-3 md:flex-col md:items-end">
                  <p className="font-serif text-4xl text-forest">
                    {room.price}€ <span className="font-sans text-xs font-normal text-stone-500">{t('accom.perNight')}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => enquire(room.name[lang])}
                    className="border border-forest px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-forest hover:text-white"
                  >
                    {tr('Perguntar por este quarto', 'Enquire About This Room', 'Se renseigner sur cette chambre')}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
        <a href="#reservar" className="mt-10 inline-block border-b border-forest pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:border-earth hover:text-earth">
          {tr('Planear a estadia', 'Plan Your Stay', 'Planifier votre séjour')}
        </a>
      </div>
    </section>
  );
}
