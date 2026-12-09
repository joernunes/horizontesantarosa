import { useState } from 'react';
import { X, ZoomIn, Camera, Sparkles, BedDouble, Trees } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface GalleryPhotoItem {
  type: 'photo';
  src: string;
  alt: string;
  tag: string;
}

interface GalleryPlaceholderItem {
  type: 'placeholder';
  roomType: string;
  title: string;
  desc: string;
  tag: string;
}

type GalleryItem = GalleryPhotoItem | GalleryPlaceholderItem;

export default function Gallery() {
  const { lang, t, tr } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<GalleryPhotoItem | null>(null);

  const images: GalleryItem[] = [
    {
      type: 'photo',
      src: '/images/guest-house-exterior.jpg',
      alt: tr('Casa de hóspedes rodeada por árvores e vegetação', 'Guest house surrounded by trees and vegetation', 'Maison d’hôtes entourée d’arbres et de végétation'),
      tag: tr('Casa de Hóspedes', 'Guest House', 'Maison d’hôtes'),
    },
    {
      type: 'photo',
      src: '/images/panoramic-view.jpg',
      alt: tr('Vista panorâmica da baía e da floresta, ilha do Príncipe', 'Panoramic view of the bay and forest, Príncipe Island', 'Vue panoramique sur la baie et la forêt, île de Príncipe'),
      tag: tr('Vista Panorâmica', 'Panoramic View', 'Vue panoramique'),
    },
    {
      type: 'photo',
      src: '/images/guest-house-facade.jpg',
      alt: tr('Fachada e alpendre da casa de hóspedes', 'Guest house facade and front porch', 'Façade et véranda de la maison d’hôtes'),
      tag: tr('Casa de Hóspedes', 'Guest House', 'Maison d’hôtes'),
    },
    {
      type: 'photo',
      src: '/images/bangalo-noite.jpg',
      alt: tr('Fachada do bangaló à noite, com portadas verdes e varanda em madeira', 'Bungalow facade at night, with green shutters and a wooden porch', 'Façade du bungalow la nuit, avec volets verts et véranda en bois'),
      tag: tr('Casa de Hóspedes', 'Guest House', 'Maison d’hôtes'),
    },
    {
      type: 'photo',
      src: '/images/praia.jpg',
      alt: tr('Praia de areia clara com água turquesa vista do alto, ilha do Príncipe', 'Pale sand beach with turquoise water seen from above, Príncipe Island', 'Plage de sable clair et eau turquoise vue d’en haut, île de Príncipe'),
      tag: tr('Ilha do Príncipe', 'Príncipe Island', 'Île de Príncipe'),
    },
    {
      type: 'photo',
      src: '/images/ave.jpg',
      alt: tr('Ave de peito azul e bico vermelho num ramo, entre a vegetação', 'Blue-breasted bird with a red beak on a branch among the vegetation', 'Oiseau à poitrine bleue et au bec rouge sur une branche, dans la végétation'),
      tag: tr('Natureza', 'Nature', 'Nature'),
    },
  ];

  const getPlaceholderIcon = (type: string) => {
    if (type === 'standard' || type === 'familiar') {
      return <BedDouble className="w-8 h-8 text-emerald-800/70 mb-3" />;
    }
    if (type === 'grounds') {
      return <Trees className="w-8 h-8 text-emerald-800/70 mb-3" />;
    }
    return <Camera className="w-8 h-8 text-emerald-800/70 mb-3" />;
  };

  return (
    <section id="galeria" className="py-24 bg-white border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-emerald-800 font-semibold tracking-wider uppercase text-xs sm:text-sm mb-3">
            {t('gallery.badge')}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 tracking-tight">
            {t('gallery.title')}
          </h2>
</div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {images.map((item, index) => {
            if (item.type === 'photo') {
              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setSelectedImage(item)}
                  className="text-left rounded-xl overflow-hidden bg-stone-100 shadow-sm group relative cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-800 min-h-[260px]"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 min-h-[260px]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity p-3 rounded-full bg-white/90 text-stone-900 shadow-lg">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-stone-900/80 text-white backdrop-blur-sm shadow">
                    {item.tag}
                  </span>
                </button>
              );
            }

            return (
              <div
                key={`${item.title}-${index}`}
                className="rounded-xl border-2 border-dashed border-stone-200 bg-stone-50/70 p-6 sm:p-8 flex flex-col justify-between min-h-[260px] relative overflow-hidden group hover:border-emerald-700/50 hover:bg-stone-50 transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-stone-200 text-stone-700">
                    {item.tag}
                  </span>
                  <Camera className="w-4 h-4 text-stone-400 group-hover:text-emerald-700 transition-colors" />
                </div>

                <div className="my-auto py-4">
                  {getPlaceholderIcon(item.roomType)}
                  <h3 className="text-lg font-bold text-stone-900 mb-1.5 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-500 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{tr('Foto real em breve', 'Authentic photo soon', 'Photo bientôt')}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label={tr('Fechar visualizador', 'Close image viewer', 'Fermer la visionneuse')}
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="max-w-4xl max-h-[85vh] overflow-hidden rounded-xl flex flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-h-[75vh] w-auto object-contain rounded-xl shadow-2xl"
            />
            <p className="mt-4 text-sm sm:text-base text-stone-200 text-center font-light px-4">
              {selectedImage.alt}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
