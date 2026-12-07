import type {ImageRef} from '../data/types';
import {useI18n} from '../lib/i18n';

/**
 * Imagem com proporção fixa (sem saltos de layout). Imagens provisórias levam uma etiqueta neutra
 * (`label` permite uma etiqueta específica, p. ex. "Fotografia do anfitrião a fornecer").
 */
export function Picture({image, ratio = 'aspect-[4/3]', className = '', priority = false, badge = true, label, position = 'object-center'}: {image: ImageRef; ratio?: string; className?: string; priority?: boolean; badge?: boolean; label?: string; position?: string}) {
  const {lang, t} = useI18n();
  return (
    <div className={`relative overflow-hidden bg-sand ${ratio} ${className}`}>
      <img
        src={image.src}
        alt={image.alt[lang]}
        width={1600}
        height={1000}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...(priority ? {fetchPriority: 'high' as const} : {})}
        className={`absolute inset-0 h-full w-full object-cover ${position}`}
      />
      {image.isPlaceholder && badge ? (
        <span data-placeholder="image" className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] bg-ivory/90 px-2 py-1 text-[11px] font-medium uppercase tracking-wide text-muted">
          [{label ?? t.common.placeholder.imagePending}]
        </span>
      ) : null}
    </div>
  );
}
