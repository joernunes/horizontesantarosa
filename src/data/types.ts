import type {Lang} from '../lib/routes';

export type Localized<T = string> = Record<Lang, T>;

/** Dado que pode ainda não existir; `verified` indica se o cliente já o confirmou. */
export interface Verifiable<T> {
  value: T | null;
  verified: boolean;
}

export interface ImageRef {
  src: string;
  /** TODO: texto alternativo real por língua quando a fotografia for fornecida. */
  alt: Localized;
  isPlaceholder: boolean;
}
