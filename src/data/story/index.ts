import {placeholderImage} from '../images';

/**
 * Página "A nossa história": só imagens provisórias e a estrutura. Texto factual (origem, anfitrião,
 * missão, filosofia, ligação local) em locales/<lang>/content.ts → content.story. NÃO inventar histórias.
 */
export const STORY_IMAGES = {
  hero: placeholderImage('landscape'),
  origin: placeholderImage('portrait'),
  island: placeholderImage('landscape'),
  approach: placeholderImage('portrait'),
};

/** Fotografias de equipa/anfitrião: slots por preencher. */
export const TEAM_SLOTS = [{id: 'host', image: placeholderImage('portrait')}, {id: 'team', image: placeholderImage('portrait')}];

/** Galeria da propriedade (provisória). */
export const STORY_GALLERY = [
  placeholderImage('landscape'),
  placeholderImage('portrait'),
  placeholderImage('portrait'),
  placeholderImage('landscape'),
  placeholderImage('landscape'),
  placeholderImage('portrait'),
];
