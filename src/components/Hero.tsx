import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <div className="relative h-screen min-h-[640px] w-full flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0 scale-105 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{ backgroundImage: 'url("/images/panoramic-view.jpg")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-900/40 to-stone-950/80" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center pt-16 sm:pt-0">
        {/* Brand Crest Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-4 p-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/25 shadow-2xl"
        >
          <img
            src="/images/logo.jpg"
            alt="Horizonte Santa Rosa"
            referrerPolicy="no-referrer"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-contain bg-white p-1 shadow-inner"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-stone-200 text-xs sm:text-sm md:text-base tracking-[0.2em] uppercase mb-4 font-medium"
        >
          {t('hero.badge')}
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-6"
        >
          {t('hero.title1')}{' '}<br />{t('hero.title2')}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-base sm:text-lg md:text-xl text-stone-100 max-w-2xl font-light mb-10 leading-relaxed"
        >
          {t('hero.subtitle')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <a
            href="#reservar"
            className="px-8 py-4 bg-emerald-800 hover:bg-emerald-700 text-white rounded-full font-semibold transition-all text-center shadow-lg"
          >
            {t('hero.ctaBook')}
          </a>
          <a
            href="#servicos"
            className="px-8 py-4 bg-white/15 hover:bg-white/25 backdrop-blur-md text-white rounded-full font-semibold transition-all text-center border border-white/30"
          >
            {t('hero.ctaServices')}
          </a>
        </motion.div>
      </div>
    </div>
  );
}
