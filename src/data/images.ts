import type {ImageRef} from './types';

const alt = {
  en: 'Placeholder image: photograph to be supplied',
  pt: 'Imagem provisória: fotografia a fornecer',
  fr: 'Image provisoire : photographie à fournir',
};

/** Imagem provisória neutra. Substituir por {src, alt, isPlaceholder:false} quando houver fotografia real. */
export const placeholderImage = (kind: 'landscape' | 'portrait' = 'landscape'): ImageRef => ({
  src: `/placeholders/${kind}.svg`,
  alt,
  isPlaceholder: true,
});
