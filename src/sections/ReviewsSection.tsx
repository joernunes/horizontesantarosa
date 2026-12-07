import {REVIEWS, averageRating} from '../data/reviews';
import {useI18n} from '../lib/i18n';
import {ReviewCard} from '../ui/ReviewCard';

/**
 * Bloco de opiniões. Só mostra opiniões verificadas reais; sem elas, estado vazio neutro (sem notas nem nomes).
 * `limit` limita o nº de cartões (pré-visualização na homepage).
 */
export function ReviewsList({limit}: {limit?: number}) {
  const {t} = useI18n();
  const reviews = limit ? REVIEWS.slice(0, limit) : REVIEWS;
  const avg = averageRating(REVIEWS);

  if (!reviews.length) {
    return (
      <p data-placeholder="reviews-empty" role="note" className="border border-dashed border-sand bg-white/60 px-5 py-8 text-center text-sm text-muted">
        {t.reviews.empty}
      </p>
    );
  }
  return (
    <div>
      {avg !== null ? (
        <p className="mb-6 text-sm text-muted" data-average>
          {t.reviews.rating}: <span className="font-medium text-ink">{avg}</span> {t.reviews.outOf} · {REVIEWS.length}
        </p>
      ) : null}
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => (
          <li key={r.id}>
            <ReviewCard review={r} />
          </li>
        ))}
      </ul>
    </div>
  );
}
