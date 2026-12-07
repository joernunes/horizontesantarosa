import {Star} from 'lucide-react';
import type {Review} from '../data/reviews';
import {useI18n} from '../lib/i18n';
import {Picture} from './Picture';

/** Cartão de opinião VERIFICADA. Só é renderizado com dados reais (REVIEWS), nunca com valores inventados. */
export function ReviewCard({review}: {review: Review}) {
  const {t} = useI18n();
  const date = new Intl.DateTimeFormat(t.meta.htmlLang, {year: 'numeric', month: 'long'}).format(new Date(review.date));
  return (
    <figure data-review={review.id} className="flex h-full flex-col border border-sand bg-white p-6">
      <p className="flex items-center gap-1 text-earth" role="img" aria-label={`${t.reviews.rating}: ${review.rating} ${t.reviews.outOf}`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} size={18} aria-hidden="true" fill={n <= review.rating ? 'currentColor' : 'none'} />
        ))}
      </p>
      <blockquote className="mt-4 flex-1 font-serif text-2xl leading-snug text-ink">{review.text}</blockquote>
      <figcaption className="mt-5 flex items-center gap-3 text-sm">
        {review.photo ? <Picture image={review.photo} ratio="aspect-square" className="h-12 w-12 shrink-0 rounded-full" badge={false} /> : null}
        <span>
          <span className="block font-medium text-ink">
            {review.guestName}
            {review.country ? `, ${review.country}` : ''}
          </span>
          <span className="block text-muted">
            {date} · {t.reviews.source}: {t.reviews.sources[review.source]}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
