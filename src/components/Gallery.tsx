import { motion, AnimatePresence } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Eyebrow from './Eyebrow';

interface Photo {
  src: string;
  alt: string;
  tag: string;
}

const INITIAL = 7; // fotografias visíveis antes de "Ver mais"

/** Galeria: mosaico que respeita a proporção de cada fotografia (2 colunas no telemóvel, 3 no ecrã grande) e visualizador com setas. */
export default function Gallery() {
  const { t, tr } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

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
    {
      src: '/images/exterior-noite-1.jpg',
      alt: tr('Casa de madeira com portadas verdes, iluminada à noite entre a vegetação', 'Wooden house with green shutters lit up at night among the vegetation', 'Maison en bois aux volets verts, éclairée la nuit au milieu de la végétation'),
      tag: tr('Exterior', 'Outdoors', 'Extérieur'),
    },
    {
      src: '/images/quarto-cama-1.jpg',
      alt: tr('Cama de casal com almofadas estampadas junto a uma janela de portadas verdes', 'Double bed with patterned cushions beside a green-shuttered window', 'Lit double avec coussins à motifs près d’une fenêtre à volets verts'),
      tag: tr('Quarto', 'Room', 'Chambre'),
    },
    {
      src: '/images/quarto-colcha-azul.jpg',
      alt: tr('Cama de casal com colcha azul estampada e cabeceira de madeira', 'Double bed with a blue patterned bedspread and wooden headboard', 'Lit double avec couvre-lit bleu à motifs et tête de lit en bois'),
      tag: tr('Quarto', 'Room', 'Chambre'),
    },
    {
      src: '/images/exterior-jardim.jpg',
      alt: tr('Entrada da casa vista do jardim, com portadas verdes e plantas', 'House entrance seen from the garden, with green shutters and plants', 'Entrée de la maison vue du jardin, avec volets verts et plantes'),
      tag: tr('Exterior', 'Outdoors', 'Extérieur'),
    },
    {
      src: '/images/quarto-janelas.jpg',
      alt: tr('Quarto luminoso com porta e janelas de portadas verdes', 'Bright room with a door and green-shuttered windows', 'Chambre lumineuse avec porte et fenêtres à volets verts'),
      tag: tr('Quarto', 'Room', 'Chambre'),
    },
    {
      src: '/images/casa-de-banho-1.jpg',
      alt: tr('Casa de banho com lavatório sobre bancada de madeira', 'Bathroom with a basin on a wooden shelf', 'Salle de bain avec vasque sur une tablette en bois'),
      tag: tr('Casa de banho', 'Bathroom', 'Salle de bain'),
    },
    {
      src: '/images/quarto-cama-2.jpg',
      alt: tr('Quarto com cama de casal e cabeceira de madeira', 'Room with a double bed and wooden headboard', 'Chambre avec lit double et tête de lit en bois'),
      tag: tr('Quarto', 'Room', 'Chambre'),
    },
    {
      src: '/images/exterior-varanda-noite.jpg',
      alt: tr('Varanda de madeira com cadeiras, iluminada ao fim do dia', 'Wooden porch with seating, lit up in the evening', 'Véranda en bois avec sièges, éclairée en soirée'),
      tag: tr('Exterior', 'Outdoors', 'Extérieur'),
    },
    {
      src: '/images/quarto-candeeiro.jpg',
      alt: tr('Quarto com candeeiro de parede e teto de madeira', 'Room with a wall light and wooden ceiling', 'Chambre avec applique murale et plafond en bois'),
      tag: tr('Quarto', 'Room', 'Chambre'),
    },
    {
      src: '/images/quarto-cama-3.jpg',
      alt: tr('Cama de casal com cabeceira de madeira e janela com portadas', 'Double bed with wooden headboard and shuttered window', 'Lit double avec tête de lit en bois et fenêtre à volets'),
      tag: tr('Quarto', 'Room', 'Chambre'),
    },
    {
      src: '/images/casa-de-banho-2.jpg',
      alt: tr('Casa de banho com lavatório de bancada e toalheiro', 'Bathroom with a countertop basin and towel rail', 'Salle de bain avec vasque et porte-serviettes'),
      tag: tr('Casa de banho', 'Bathroom', 'Salle de bain'),
    },
    {
      src: '/images/quarto-porta-aberta.jpg',
      alt: tr('Quarto com a porta aberta para o jardim', 'Room with the door open to the garden', 'Chambre dont la porte s’ouvre sur le jardin'),
      tag: tr('Quarto', 'Room', 'Chambre'),
    },
    {
      src: '/images/quarto-ventoinha.jpg',
      alt: tr('Quarto espaçoso com ventoinha de parede', 'Spacious room with a wall fan', 'Chambre spacieuse avec ventilateur mural'),
      tag: tr('Quarto', 'Room', 'Chambre'),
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
          <div className="flex justify-center"><Eyebrow>{t('gallery.badge')}</Eyebrow></div>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-6xl">{t('gallery.title')}</h2>
        </div>

        <ul className="mt-12 columns-2 gap-3 sm:gap-4 md:mt-16 md:columns-3 md:gap-5">
          {photos.slice(0, showAll ? photos.length : INITIAL).map((photo, i) => (
            <motion.li
              key={photo.src}
              initial={i >= INITIAL ? { opacity: 0, y: 28 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i >= INITIAL ? (i - INITIAL) * 0.08 : 0, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 break-inside-avoid sm:mb-4 md:mb-5"
            >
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
            </motion.li>
          ))}
        </ul>

        <AnimatePresence>
        {!showAll && photos.length > INITIAL && (
          <motion.div exit={{ opacity: 0, height: 0, marginTop: 0 }} transition={{ duration: 0.4 }} className="mt-10 flex justify-center overflow-hidden">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="border border-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-white"
            >
              {tr('Ver mais', 'See more', 'Voir plus')}
            </button>
          </motion.div>
        )}
        </AnimatePresence>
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
