import { pagePath } from '../lib/pages';
import { useLanguage } from '../context/LanguageContext';
import Eyebrow from './Eyebrow';

/** Página "Sobre": identidade, missão e visão da guest house. */
export default function AboutPage() {
  const { t, tr, lang } = useLanguage();

  return (
    <>
      <header className="relative flex min-h-[55svh] items-end overflow-hidden bg-forest">
        <img
          src="/images/casa.jpg"
          alt={t('about.photoFacadeDesc')}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/30" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-32 text-white sm:px-8 md:pb-16">
          <Eyebrow light>{tr('Sobre', 'About', 'À propos')}</Eyebrow>
          <h1 className="mt-4 text-5xl md:text-7xl">
            {tr('Um lugar para abrandar.', 'A Place to Slow Down.', 'Un lieu pour ralentir.')}
          </h1>
        </div>
      </header>

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="text-lg font-light leading-relaxed text-stone-600 md:text-xl">{t('about.p1')}</p>
          <p className="mt-6 text-lg font-light leading-relaxed text-stone-600 md:text-xl">{t('about.p2')}</p>
        </div>
      </section>

      <section className="bg-stone-50 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 md:grid-cols-2 md:gap-24">
          <div>
            <Eyebrow>{t('about.missionTitle')}</Eyebrow>
            <p className="mt-6 font-serif text-3xl leading-snug text-stone-900 md:text-4xl">{t('about.missionText')}</p>
          </div>
          <div>
            <Eyebrow>{t('about.visionTitle')}</Eyebrow>
            <p className="mt-6 font-serif text-3xl leading-snug text-stone-900 md:text-4xl">{t('about.visionText')}</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-center md:py-28">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="text-4xl text-stone-900 md:text-5xl">
            {tr('A sua estadia no Príncipe começa aqui.', 'Your Stay in Príncipe Starts Here.', 'Votre séjour à Príncipe commence ici.')}
          </h2>
          <a href={pagePath('accommodation', lang)} className="mt-8 inline-block bg-forest px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-emerald-900">
            {tr('Ver alojamento', 'See Accommodation', 'Voir l’hébergement')}
          </a>
        </div>
      </section>
    </>
  );
}
