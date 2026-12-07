import {useRef, useState} from 'react';
import type {ImageRef} from '../data/types';
import {Picture} from './Picture';

/**
 * Galeria. `full`: no telemóvel desliza (scroll-snap, com a imagem seguinte à vista e contador);
 * a partir de md mostra a imagem principal grande e a grelha de imagens. `preview` mostra só a faixa de miniaturas.
 */
export function Gallery({images, main, variant = 'full'}: {images: ImageRef[]; main?: ImageRef; variant?: 'full' | 'preview'}) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  if (variant === 'preview') {
    return (
      <ul className="grid grid-cols-3 gap-1.5" aria-hidden="false">
        {images.slice(0, 3).map((img, i) => (
          <li key={i}>
            <Picture image={img} ratio="aspect-square" badge={false} />
          </li>
        ))}
      </ul>
    );
  }

  const all = main ? [main, ...images] : images;
  const onScroll = () => {
    const el = track.current;
    if (!el || !el.children.length) return;
    const first = el.children[0] as HTMLElement;
    const step = first.offsetWidth + 8;
    setIndex(Math.min(all.length - 1, Math.max(0, Math.round(el.scrollLeft / step))));
  };

  return (
    <>
      <div className="md:hidden">
        <ul ref={track} onScroll={onScroll} className="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label={`${index + 1} / ${all.length}`} tabIndex={0}>
          {all.map((img, i) => (
            <li key={i} className="w-[86%] shrink-0 snap-start">
              <Picture image={img} ratio="aspect-[4/5]" priority={i === 0} />
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs font-medium tracking-wider text-muted" aria-live="polite">
          {index + 1} / {all.length}
        </p>
      </div>
      <div className="hidden gap-2 md:grid md:grid-cols-3">
        {main ? <Picture image={main} ratio="aspect-[16/9]" className="md:col-span-3" priority /> : null}
        {images.map((img, i) => (
          <Picture key={i} image={img} ratio="aspect-[4/3]" />
        ))}
      </div>
    </>
  );
}
