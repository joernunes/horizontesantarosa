import { useLanguage } from '../context/LanguageContext';
import Eyebrow from './Eyebrow';
import { aboutPath } from '../lib/pages';

/** 02 — The Place: secção editorial com fotografia grande e texto curto. */
export default function About() {
  const { t, tr, lang } = useLanguage();

  return (
    <section id="casa" className="bg-white py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-7">
          <img
            src="/images/casa.jpg"
            alt={tr('Fachada e varanda do bangaló, com portadas e porta verdes', 'Bungalow facade and porch, with green shutters and door', 'Façade et véranda du bungalow, avec volets et porte verts')}
            loading="lazy"
            className="aspect-square w-full object-cover"
          />
        </div>
        <div className="lg:col-span-5">
          <Eyebrow>{tr('A Casa', 'The Place', 'La maison')}</Eyebrow>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-6xl">
            {tr('Um lugar para abrandar.', 'A Place to Slow Down.', 'Un lieu pour ralentir.')}
          </h2>
          <p className="mt-6 text-base font-light leading-relaxed text-stone-600 md:text-lg">{t('about.p1')}</p>
          <p className="mt-4 text-base font-light leading-relaxed text-stone-600 md:text-lg">{t('about.p2')}</p>
          <a href={aboutPath(lang)} className="mt-8 inline-block border-b border-forest pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:border-forest/60 hover:text-forest">
            {tr('Descobrir a nossa Guest House', 'Discover Our Guest House', 'Découvrir notre maison d’hôtes')}
          </a>
        </div>
      </div>

    </section>
  );
}
