import { useLanguage } from '../context/LanguageContext';
import { pagePath } from '../lib/pages';

/** 01 — The Welcome: fotografia a toda a janela, copy curta, dois CTA. */
export default function Hero() {
  const { tr, lang } = useLanguage();

  return (
    <header className="relative flex min-h-[90svh] w-full flex-col justify-end overflow-hidden bg-forest">
      <img
        src="/images/panoramic-view.jpg"
        alt={tr('Vista panorâmica sobre a vegetação e a baía na ilha do Príncipe', 'Panoramic view over the vegetation and bay on Príncipe Island', 'Vue panoramique sur la végétation et la baie de l’île de Príncipe')}
        className="absolute inset-0 h-full w-full object-cover object-[42%_50%] md:object-center"
        fetchPriority="high"
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/45 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      <div className="relative mx-auto w-full max-w-4xl px-5 pb-12 pt-32 text-center md:pb-20">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/85">
          {tr('Bem-vindo à Horizonte Santa Rosa', 'Welcome to Horizonte Santa Rosa', 'Bienvenue à Horizonte Santa Rosa')}
        </p>
        <h1 className="text-[2.6rem] leading-[1.05] text-white md:text-7xl">
          {tr('Um acolhimento caloroso espera por si no Príncipe.', 'A Warm Welcome Awaits in Príncipe.', 'Un accueil chaleureux vous attend à Príncipe.')}
        </h1>
        <p className="mt-4 text-base font-light tracking-wide text-white/90 md:text-xl">
          {tr('Descubra a ilha. Sinta-se em casa.', 'Discover the island. Feel at home.', 'Découvrez l’île. Sentez-vous chez vous.')}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={pagePath('about', lang)} className="w-full bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-stone-100 sm:w-auto">
            {tr('Explorar a Guest House', 'Explore the Guest House', 'Explorer la maison d’hôtes')}
          </a>
          <a href={pagePath('plan', lang) + '#reservar'} className="w-full border border-white/80 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-forest sm:w-auto">
            {tr('Planear a Estadia', 'Plan Your Stay', 'Planifier votre séjour')}
          </a>
        </div>
      </div>
    </header>
  );
}
