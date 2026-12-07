import {placeholderImage} from '../images';

/** Catálogo de comodidades confirmadas. TODO: preencher só com o que o cliente confirmar. */
export const AMENITY_IDS: string[] = [];

/** "Porquê ficar aqui": slots por preencher (texto em src/locales/<lang>). */
export const HIGHLIGHT_SLOTS = [{id: 'highlight-1'}, {id: 'highlight-2'}, {id: 'highlight-3'}];

export const PROPERTY_IMAGES = {
  hero: placeholderImage('landscape'),
  intro: placeholderImage('portrait'),
  story: placeholderImage('portrait'),
  location: placeholderImage('landscape'),
};
