import type {ImageRef} from '../types';

/**
 * Opiniões de hóspedes. SÓ opiniões VERIFICADAS reais. Nunca inventar nomes, notas ou textos.
 * Vazio hoje → a interface mostra um estado vazio neutro e nenhuma nota.
 */
export type ReviewSource = 'direct' | 'google' | 'booking' | 'tripadvisor' | 'other';

export interface Review {
  id: string;
  guestName: string;
  country: string;
  /** Texto original (na língua em que o hóspede o escreveu). */
  text: string;
  /** 1 a 5. */
  rating: number;
  /** ISO YYYY-MM-DD. */
  date: string;
  source: ReviewSource;
  photo?: ImageRef;
}

export const REVIEWS: Review[] = [];

/**
 * Compatibilidade com fontes futuras (Google, Booking, Tripadvisor…): cada fonte devolve Review[]
 * já normalizadas. Nada está ligado: só a interface.
 */
export interface ReviewProvider {
  id: ReviewSource;
  fetchReviews: () => Promise<Review[]>;
}

/** Nota média só existe se houver opiniões. */
export function averageRating(reviews: Review[]): number | null {
  if (!reviews.length) return null;
  return Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10;
}
