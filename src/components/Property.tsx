import { useLanguage } from '../context/LanguageContext';
import Eyebrow from './Eyebrow';
import { pagePath } from '../lib/pages';

/** 03 — The Property Experience: composição editorial com fotografias reais da propriedade. */
export default function Property() {
  const { tr, lang } = useLanguage();

  return (
    <section id="propriedade" className="bg-stone-50 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <Eyebrow>{tr('A Propriedade', 'The Property', 'La propriété')}</Eyebrow>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-6xl">
            {tr('Cada estadia tem o seu próprio ritmo.', 'Every Stay Has Its Own Rhythm.', 'Chaque séjour a son propre rythme.')}
          </h2>
          <p className="mt-5 font-light leading-relaxed text-stone-600 md:text-lg">
            {tr(
              'Uma casa rodeada de vegetação, com fachada e alpendre voltados para a paisagem verde de Santa Rosa.',
              'A house surrounded by vegetation, with a facade and front porch facing the green landscape of Santa Rosa.',
              'Une maison entourée de végétation, avec une façade et un porche face au paysage verdoyant de Santa Rosa.',
            )}
          </p>
        </div>

        <div className="-mx-5 mt-14 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-12 md:gap-6 md:overflow-visible md:px-0">
          <img
            src="/images/casa.jpg"
            alt={tr('Fachada e varanda do bangaló, com portadas e porta verdes', 'Bungalow facade and porch, with green shutters and door', 'Façade et véranda du bungalow, avec volets et porte verts')}
            loading="lazy"
            className="aspect-[4/5] w-[82%] shrink-0 snap-center object-cover md:aspect-[4/3] md:w-full md:col-span-8 md:row-span-2 md:h-full"
          />
          <img
            src="/images/praia.jpg"
            alt={tr('Praia de areia clara e água turquesa vista do alto, na ilha do Príncipe', 'Pale sand beach and turquoise water seen from above, on Príncipe Island', 'Plage de sable clair et eau turquoise vue d’en haut, sur l’île de Príncipe')}
            loading="lazy"
            className="aspect-[4/5] w-[82%] shrink-0 snap-center object-cover md:aspect-[4/3] md:w-full md:col-span-4"
          />
          <img
            src="/images/panoramic-view.jpg"
            alt={tr('Vista panorâmica a partir da propriedade', 'Panoramic view from the property', 'Vue panoramique depuis la propriété')}
            loading="lazy"
            className="aspect-[4/5] w-[82%] shrink-0 snap-center object-cover md:aspect-[4/3] md:w-full md:col-span-4"
          />
        </div>

        <a href={pagePath('about', lang)} className="mt-10 inline-block border-b border-forest pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:border-forest/60 hover:text-forest">
          {tr('Explorar a Propriedade', 'Explore the Property', 'Explorer la propriété')}
        </a>
      </div>
    </section>
  );
}
