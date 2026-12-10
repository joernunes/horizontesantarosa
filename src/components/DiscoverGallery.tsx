import { useLanguage } from '../context/LanguageContext';
import Eyebrow from './Eyebrow';

interface Photo { src: string; alt: string }

/** Fotografias de lugares do Príncipe. Acrescentar aqui as reais (src + alt); os espaços
 *  vazios mostram um marcador até haver fotografias. Não inventar legendas nem locais. */
const PHOTOS: Photo[] = [
  { src: '/images/panoramic-view.jpg', alt: 'Vista panorâmica sobre a vegetação e a baía na ilha do Príncipe' },
];
const SLOTS = 6;

// Mosaico: tamanhos diferentes em ecrãs médios e grandes.
const SHAPES = [
  'md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto',
  'aspect-[4/3]',
  'aspect-[4/3]',
  'aspect-[4/3]',
  'aspect-[4/3]',
  'sm:col-span-2 md:col-span-4 aspect-[16/9] md:aspect-auto',
];

export default function DiscoverGallery() {
  const { tr } = useLanguage();
  const items = Array.from({ length: SLOTS }, (_, i) => PHOTOS[i] ?? null);

  return (
    <section id="imagens" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <Eyebrow>{tr('A Ilha em Imagens', 'The Island in Pictures', 'L’île en images')}</Eyebrow>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-5xl">
            {tr('Lugares do Príncipe', 'Places of Príncipe', 'Lieux de Príncipe')}
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-stone-600 md:text-lg">
            {tr('Paisagens e lugares da ilha do Príncipe.', 'Landscapes and places on Príncipe Island.', 'Paysages et lieux de l’île de Príncipe.')}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 md:auto-rows-[14rem] md:grid-cols-4 md:gap-4">
          {items.map((p, i) =>
            p ? (
              <figure key={p.src} className={`overflow-hidden bg-stone-100 ${SHAPES[i]}`}>
                <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover" />
              </figure>
            ) : (
              <div key={i} role="img" aria-label={tr('Fotografia da ilha por fornecer', 'Island photo to be provided', 'Photo de l’île à fournir')}
                className={`flex items-center justify-center border border-stone-200 bg-stone-100 px-4 text-center text-[11px] uppercase tracking-[0.18em] text-stone-500 ${SHAPES[i]}`}>
                {tr('Fotografia da ilha por fornecer', 'Island photo to be provided', 'Photo de l’île à fournir')}
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
