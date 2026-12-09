import type { MouseEvent } from 'react';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/** 01 — The Welcome: fotografia a toda a janela, título serifado itálico centrado, "Começar a explorar" com seta animada. */
export default function Hero() {
  const { tr } = useLanguage();
  const explore = (e: MouseEvent<HTMLButtonElement>) => {
    const next = e.currentTarget.closest('header')?.nextElementSibling;
    next?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-forest">
      <img
        src="/images/panoramic-view.jpg"
        alt={tr('Vista panorâmica sobre a vegetação e a baía na ilha do Príncipe', 'Panoramic view over the vegetation and bay on Príncipe Island', 'Vue panoramique sur la végétation et la baie de l’île de Príncipe')}
        className="absolute inset-0 h-full w-full object-cover object-[42%_50%] md:object-center"
        fetchPriority="high"
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/45 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      <div className="relative mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 pb-28 pt-32 text-center md:pb-32">
        <h1 className="font-serif text-[2.75rem] font-medium italic leading-[1.05] text-white md:text-7xl lg:text-8xl">
          {tr('Um acolhimento caloroso, no coração do Príncipe', 'A warm welcome, in the heart of Príncipe', 'Un accueil chaleureux, au cœur de Príncipe')}
        </h1>
        <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-white/90 md:text-lg">
          {tr('Descubra a ilha. Sinta-se em casa.', 'Discover the island. Feel at home.', 'Découvrez l’île. Sentez-vous chez vous.')}
        </p>
      </div>

      {/* Começar a explorar: texto e seta com movimento discreto */}
      <button type="button" onClick={explore} aria-label={tr('Começar a explorar', 'Start exploring', 'Commencer à explorer')}
        className="absolute inset-x-0 bottom-8 mx-auto flex w-fit flex-col items-center gap-2 text-white md:bottom-10">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
          {tr('Começar a explorar', 'Start exploring', 'Commencer à explorer')}
        </span>
        <ArrowDown className="h-5 w-5 motion-safe:animate-[hero-bob_2.2s_ease-in-out_infinite]" />
      </button>
    </header>
  );
}
