import {placeholderImage} from '../images';
import type {ImageRef} from '../types';

/**
 * Experiências. Três tipos DISTINTOS (nunca misturar):
 *  - inspiration: inspiração geral sobre o destino (não é oferta nem atividade confirmada);
 *  - offered:     atividades realmente oferecidas pelo Horizonte Santa Rosa;
 *  - external:    atividades de terceiros que podem ser recomendadas.
 * Hoje só existem as 6 categorias de inspiração (rótulos neutros). Não há atividades, operadores,
 * locais nem preços inventados. Texto (título, descrição, local, duração, prática) em
 * locales/<lang>/content.ts → content.experiences.items[id]; vazio = por preencher.
 */
export type ExperienceCategory = 'beaches' | 'nature' | 'hiking' | 'culture' | 'food' | 'discovery';
export type ExperienceKind = 'inspiration' | 'offered' | 'external';
export type ExperienceStatus = 'confirmed' | 'pending';

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = ['beaches', 'nature', 'hiking', 'culture', 'food', 'discovery'];

export interface Experience {
  id: string;
  category: ExperienceCategory;
  kind: ExperienceKind;
  /** pending só aparece em desenvolvimento, com selo. */
  status: ExperienceStatus;
  image: ImageRef;
  gallery: ImageRef[];
  /** Pedido de informação disponível (null = por confirmar). */
  enquiryAvailable: boolean | null;
  /** ids de conteúdo relacionado. */
  related: string[];
}

const make = (category: ExperienceCategory): Experience => ({
  id: category,
  category,
  kind: 'inspiration',
  status: 'pending',
  image: placeholderImage('landscape'),
  gallery: [placeholderImage('landscape'), placeholderImage('portrait')],
  enquiryAvailable: null,
  related: [],
});

export const EXPERIENCES: Experience[] = EXPERIENCE_CATEGORIES.map(make);
