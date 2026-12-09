import { useLanguage } from '../context/LanguageContext';
import Eyebrow from './Eyebrow';

/** 02 — The Place: secção editorial com fotografia grande e texto curto. */
export default function About() {
  const { t, tr } = useLanguage();

  return (
    <section id="casa" className="bg-white py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-7">
          <img
            src="/images/guest-house-exterior.jpg"
            alt={t('about.photoExteriorDesc')}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div className="lg:col-span-5">
          <Eyebrow>{tr('A Casa', 'The Place', 'La maison')}</Eyebrow>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-6xl">
            {tr('Um lugar para abrandar.', 'A Place to Slow Down.', 'Un lieu pour ralentir.')}
          </h2>
          <p className="mt-6 text-base font-light leading-relaxed text-stone-600 md:text-lg">{t('about.p1')}</p>
          <p className="mt-4 text-base font-light leading-relaxed text-stone-600 md:text-lg">{t('about.p2')}</p>
          <a href="#alojamento" className="mt-8 inline-block border-b border-forest pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:border-forest/60 hover:text-forest">
            {tr('Descobrir a nossa Guest House', 'Discover Our Guest House', 'Découvrir notre maison d’hôtes')}
          </a>
        </div>
      </div>

      <div className="mx-auto mt-20 grid max-w-7xl gap-10 border-t border-stone-200 px-5 pt-12 sm:px-8 md:grid-cols-2 md:gap-20">
        <div>
          <h3 className="text-2xl text-stone-900">{t('about.missionTitle')}</h3>
          <p className="mt-3 font-light leading-relaxed text-stone-600">{t('about.missionText')}</p>
        </div>
        <div>
          <h3 className="text-2xl text-stone-900">{t('about.visionTitle')}</h3>
          <p className="mt-3 font-light leading-relaxed text-stone-600">{t('about.visionText')}</p>
        </div>
      </div>
    </section>
  );
}
