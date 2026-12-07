import {placeholderImage, REAL_IMAGES} from '../images';

/** Catálogo de comodidades confirmadas. TODO: preencher só com o que o cliente confirmar. */
export const AMENITY_IDS: string[] = [];

/** "Porquê ficar aqui": slots por preencher (texto em src/locales/<lang>). */
export const HIGHLIGHT_SLOTS = [{id: 'highlight-1'}, {id: 'highlight-2'}, {id: 'highlight-3'}];

export const PROPERTY_IMAGES = {
  hero: REAL_IMAGES.facade,
  intro: REAL_IMAGES.exterior,
  story: REAL_IMAGES.facade,
  location: REAL_IMAGES.panorama,
  /** Ainda sem fotografia real (detalhes e momentos de hospitalidade). */
  detail: placeholderImage('portrait'),
  moment: placeholderImage('landscape'),
};
