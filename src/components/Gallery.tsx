import { useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Eyebrow from './Eyebrow';

interface Photo {
  src: string;
  alt: string;
  tag: string;
}

/** Galeria: mosaico que respeita a proporção de cada fotografia (2 colunas no telemóvel, 3 no ecrã grande) e visualizador com setas. */
export default function Gallery() {
  const { t, tr } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);

  const photos: Photo[] = [
    {
      src: '/images/panoramic-view.jpg',
      alt: tr('Vista panorâmica da baía e da floresta, ilha do Príncipe', 'Panoramic view of the bay and forest, Príncipe Island', 'Vue panoramique sur la baie et la forêt, île de Príncipe'),
      tag: tr('Vista Panorâmica', 'Panoramic View', 'Vue panoramique'),
    },
    {
      src: '/images/praia.jpg',
      alt: tr('Praia de areia clara com água turquesa vista do alto, ilha do Príncipe', 'Pale sand beach with turquoise water seen from above, Príncipe Island', 'Plage de sable clair et eau turquoise vue d’en haut, île de Príncipe'),
      tag: tr('Ilha do Príncipe', 'Príncipe Island', 'Île de Príncipe'),
    },
    {
      src: '/images/ave.jpg',
      alt: tr('Ave de peito azul e bico vermelho num ramo, entre a vegetação', 'Blue-breasted bird with a red beak on a branch among the vegetation', 'Oiseau à poitrine bleue et au bec rouge sur une branche, dans la végétation'),
      tag: tr('Natureza', 'Nature', 'Nature'),
    },
  ];

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  // Teclado (Esc, setas) e fundo sem scroll com o visualizador aberto.
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, close, step]);

  const current = open === null ? null : photos[open];

  return (
    <section id="galeria" className="border-t border-stone-200 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>{t('gallery.badge')}</Eyebrow>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-6xl">{t('gallery.title')}</h2>
        </div>

        <ul className="mt-12 columns-2 gap-3 sm:gap-4 md:mt-16 md:columns-3 md:gap-5">
          {photos.map((photo, i) => (
            <li key={photo.src} className="mb-3 break-inside-avoid sm:mb-4 md:mb-5">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={photo.alt}
                className="group relative block w-full overflow-hidden bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" className="block h-auto w-full transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/25">
                  <ZoomIn className="h-4 w-4 text-white opacity-0 drop-shadow transition-opacity group-hover:opacity-100" />
                </span>
                <span className="absolute bottom-1.5 left-1.5 bg-white/90 px-1.5 py-0.5 text-[8px] font-semibold uppercase leading-none tracking-[0.12em] text-stone-800 sm:bottom-2 sm:left-2 sm:px-2 sm:py-1 sm:text-[9px]">
                  {photo.tag}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {current && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
        >
          <button onClick={close} className="absolute right-4 top-4 bg-white/10 p-2 text-white transition-colors hover:bg-white/20" aria-label={tr('Fechar visualizador', 'Close image viewer', 'Fermer la visionneuse')}>
            <X className="h-6 w-6" />
          </button>
          {photos.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/10 p-2 text-white transition-colors hover:bg-white/20 sm:left-5" aria-label={tr('Fotografia anterior', 'Previous photo', 'Photo précédente')}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/10 p-2 text-white transition-colors hover:bg-white/20 sm:right-5" aria-label={tr('Fotografia seguinte', 'Next photo', 'Photo suivante')}>
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
          <figure className="flex max-h-full max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.alt} className="max-h-[78svh] w-auto max-w-full object-contain" />
            <figcaption className="mt-4 px-4 text-center text-sm font-light text-stone-200 sm:text-base">
              {current.alt}
              <span className="ml-3 text-xs text-stone-400">{(open ?? 0) + 1} / {photos.length}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
