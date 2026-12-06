import { Sparkles, Compass, Camera } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="sobre" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          
          <div className="space-y-8">
            <div>
              <p className="text-emerald-800 font-semibold tracking-wider uppercase text-xs sm:text-sm mb-3">
                {t('about.badge')}
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 leading-snug tracking-tight">
                {t('about.title')}
              </h2>
            </div>
            
            <div className="space-y-4 text-stone-600 leading-relaxed text-base sm:text-lg font-light">
              <p>
                {t('about.p1')}
              </p>
              <p>
                {t('about.p2')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 relative">
            {[
              {
                src: '/images/guest-house-exterior.jpg',
                alt: t('about.photoExteriorDesc'),
                tag: t('about.photoExteriorTag'),
                className: 'mt-8',
              },
              {
                src: '/images/guest-house-facade.jpg',
                alt: t('about.photoFacadeDesc'),
                tag: t('about.photoFacadeTag'),
                className: '',
              },
            ].map((photo) => (
              <div
                key={photo.src}
                className={`group relative aspect-[4/5] rounded-xl overflow-hidden shadow-md border border-stone-200/60 bg-stone-100 ${photo.className}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-800/85 backdrop-blur-sm mb-1">
                    {photo.tag}
                  </span>
                  <p className="text-xs sm:text-sm font-medium leading-tight text-stone-100 drop-shadow-sm">
                    {photo.alt}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Mission and Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-stone-200/80">
          {/* Missão Card */}
          <div className="bg-white rounded-xl p-8 sm:p-10 border border-stone-200 shadow-sm relative overflow-hidden group hover:border-emerald-700/40 hover:shadow-md transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-800 group-hover:text-white transition-all duration-300">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-stone-900 mb-4 flex items-center gap-3 tracking-tight">
              {t('about.missionTitle')}
            </h3>
            <p className="text-stone-600 font-light text-base leading-relaxed">
              {t('about.missionText')}
            </p>
          </div>

          {/* Visão Card */}
          <div className="bg-white rounded-xl p-8 sm:p-10 border border-stone-200 shadow-sm relative overflow-hidden group hover:border-emerald-700/40 hover:shadow-md transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-800 group-hover:text-white transition-all duration-300">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-stone-900 mb-4 flex items-center gap-3 tracking-tight">
              {t('about.visionTitle')}
            </h3>
            <p className="text-stone-600 font-light text-base leading-relaxed">
              {t('about.visionText')}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
