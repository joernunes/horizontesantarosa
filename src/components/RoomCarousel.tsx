import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export interface RoomPhoto { src: string; alt: string }

/** Carrossel horizontal de fotografias do quarto. Sem fotografias, mostra marcadores. */
export default function RoomCarousel({ photos = [], placeholders = 3 }: { photos?: RoomPhoto[]; placeholders?: number }) {
  const { tr } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = photos.length || placeholders;

  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const n = Math.max(0, Math.min(count - 1, i));
    el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' });
  };
  const onScroll = () => {
    const el = ref.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const btn = 'absolute top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center bg-white/90 text-stone-800 transition-colors hover:bg-white md:flex disabled:opacity-0';

  return (
    <div className="relative">
      <div ref={ref} onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="group" aria-roledescription="carousel" aria-label={tr('Fotografias do quarto', 'Room photos', 'Photos de la chambre')}>
        {photos.length > 0
          ? photos.map((p) => (
              <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full shrink-0 snap-center object-cover" />
            ))
          : Array.from({ length: placeholders }, (_, i) => (
              <div key={i} role="img" aria-label={tr('Fotografia do quarto por fornecer', 'Room photo to be provided', 'Photo de la chambre à fournir')}
                className="flex aspect-[4/3] w-full shrink-0 snap-center items-center justify-center border border-stone-200 bg-stone-100 px-6 text-center text-xs uppercase tracking-[0.18em] text-stone-500">
                {tr('Fotografia do quarto por fornecer', 'Room photo to be provided', 'Photo de la chambre à fournir')} · {i + 1}/{count}
              </div>
            ))}
      </div>

      <button type="button" aria-label={tr('Anterior', 'Previous', 'Précédent')} onClick={() => go(index - 1)} disabled={index === 0} className={`${btn} left-3`}><ChevronLeft className="h-5 w-5" /></button>
      <button type="button" aria-label={tr('Seguinte', 'Next', 'Suivant')} onClick={() => go(index + 1)} disabled={index === count - 1} className={`${btn} right-3`}><ChevronRight className="h-5 w-5" /></button>

      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
        {Array.from({ length: count }, (_, i) => (
          <button key={i} type="button" onClick={() => go(i)} aria-label={`${i + 1}/${count}`} aria-current={i === index}
            className={`h-2 w-2 rounded-full border border-stone-500 transition-colors ${i === index ? 'bg-stone-700' : 'bg-white/80'}`} />
        ))}
      </div>
    </div>
  );
}
