import { useLanguage } from '../context/LanguageContext';

/** 01 — The Welcome: fotografia a toda a janela, copy editorial, sem botões. */
export default function Hero() {
  const { tr } = useLanguage();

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

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8 md:pb-24">
        <div className="max-w-3xl">
          <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/85">
            <span aria-hidden className="h-px w-10 bg-white/70" />
            {tr('Ilha do Príncipe · São Tomé e Príncipe', 'Príncipe Island · São Tomé and Príncipe', 'Île de Príncipe · São Tomé-et-Príncipe')}
          </p>
          <h1 className="mt-6 text-[2.6rem] leading-[1.02] text-white md:text-7xl lg:text-8xl">
            {tr('Um acolhimento caloroso espera por si no Príncipe.', 'A Warm Welcome Awaits in Príncipe.', 'Un accueil chaleureux vous attend à Príncipe.')}
          </h1>
          <p className="mt-6 max-w-md font-serif text-xl italic text-white/90 md:text-2xl">
            {tr('Descubra a ilha. Sinta-se em casa.', 'Discover the island. Feel at home.', 'Découvrez l’île. Sentez-vous chez vous.')}
          </p>
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-white/30 pt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
          <span>Horizonte Santa Rosa</span>
          <span aria-hidden className="hidden sm:inline">{tr('Deslize para descobrir', 'Scroll to discover', 'Faites défiler')} ↓</span>
        </div>
      </div>
    </header>
  );
}
