import type {ImageRef} from './types';

const alt = {
  en: 'Placeholder image: photograph to be supplied',
  pt: 'Imagem provisória: fotografia a fornecer',
  fr: 'Image provisoire : photographie à fournir',
};

/** Fotografias reais fornecidas pelo cliente. O texto alternativo descreve apenas o que se vê. */
export const REAL_IMAGES = {
  facade: {
    src: '/images/guest-house-facade.jpg',
    alt: {
      en: 'Wooden guest house facade with lime-green shutters and door, a covered veranda and tropical plants in the foreground',
      pt: 'Fachada da casa em madeira com portadas e porta verde-lima, varanda coberta e plantas tropicais em primeiro plano',
      fr: 'Façade en bois de la maison avec volets et porte vert citron, véranda couverte et plantes tropicales au premier plan',
    },
    isPlaceholder: false,
  } as ImageRef,
  exterior: {
    src: '/images/guest-house-exterior.jpg',
    alt: {
      en: 'Exterior of the wooden guest house seen through green hedges and tall trees',
      pt: 'Exterior da casa em madeira visto através de sebes verdes e árvores altas',
      fr: 'Extérieur de la maison en bois vu à travers des haies vertes et de grands arbres',
    },
    isPlaceholder: false,
  } as ImageRef,
  panorama: {
    src: '/images/panoramic-view.jpg',
    alt: {
      en: 'View over a calm bay and forested hills, seen from among tall trees',
      pt: 'Vista sobre uma baía calma e colinas cobertas de floresta, entre árvores altas',
      fr: 'Vue sur une baie calme et des collines boisées, entre de grands arbres',
    },
    isPlaceholder: false,
  } as ImageRef,
};

/** Imagem provisória neutra. Substituir por {src, alt, isPlaceholder:false} quando houver fotografia real. */
export const placeholderImage = (kind: 'landscape' | 'portrait' = 'landscape'): ImageRef => ({
  src: `/placeholders/${kind}.svg`,
  alt,
  isPlaceholder: true,
});
