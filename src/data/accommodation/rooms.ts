import {placeholderImage} from '../images';
import type {ImageRef, Verifiable} from '../types';
import type {ServiceId} from '../services';

/**
 * ⚠️ DADOS PROVISÓRIOS DE ALOJAMENTO
 * Os nomes e os preços vêm da conversa inicial do projeto. NÃO são preços comerciais confirmados
 * (price.verified: false). Capacidade, camas, comodidades e textos estão por preencher (TODO).
 * Os textos por língua (nome, descrição, camas) vivem em src/locales/<lang>/rooms.ts.
 * Esta é a única fonte de preços: nunca repetir valores em componentes.
 */
export type RoomId = 'standard' | 'standardTransfer' | 'superior' | 'superiorMedical';

export interface Room {
  id: RoomId;
  slug: string;
  /** Preço de referência por noite. */
  price: {amount: number | null; currency: 'EUR'; unit: 'night'; verified: boolean};
  /** TODO: capacidade real (nº de hóspedes). */
  capacity: Verifiable<number>;
  /** TODO: ids de comodidades confirmadas (catálogo em src/data/property). */
  amenities: Verifiable<string[]>;
  /** Serviços incluídos no preço. Só o que o nome do quarto implica; por confirmar. */
  includedServices: Verifiable<ServiceId[]>;
  /** TODO: serviços opcionais com custo, quando existirem. */
  additionalServices: Verifiable<ServiceId[]>;
  image: ImageRef;
  /** Pré-visualização da galeria. TODO: fotografias reais. */
  gallery: ImageRef[];
}

const gallery = (): ImageRef[] => [placeholderImage('landscape'), placeholderImage('portrait'), placeholderImage('landscape')];

const make = (
  id: RoomId,
  slug: string,
  amount: number,
  included: ServiceId[],
): Room => ({
  id,
  slug,
  price: {amount, currency: 'EUR', unit: 'night', verified: false},
  capacity: {value: null, verified: false},
  amenities: {value: [], verified: false},
  includedServices: {value: included, verified: false},
  additionalServices: {value: [], verified: false},
  image: placeholderImage('landscape'),
  gallery: gallery(),
});

export const ROOMS: Room[] = [
  make('standard', 'standard-room', 50, []),
  make('standardTransfer', 'standard-room-transfer', 60, ['transfer']),
  make('superior', 'superior-room', 70, []),
  make('superiorMedical', 'superior-room-medical-assistance', 80, ['medical']),
];

export const getRoomById = (id: string) => ROOMS.find((r) => r.id === id);
export const getRoomBySlug = (slug: string) => ROOMS.find((r) => r.slug === slug);
export const getRelatedRooms = (id: RoomId, count = 3) => ROOMS.filter((r) => r.id !== id).slice(0, count);
