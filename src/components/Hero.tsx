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
        src="/images/hero.jpg"
        alt={tr('Praia de areia clara e água turquesa vista do alto, rodeada de palmeiras, na ilha do Príncipe', 'Pale sand beach and turquoise water seen from above, surrounded by palm trees, on Príncipe Island', 'Plage de sable clair et eau turquoise vue d’en haut, entourée de palmiers, sur l’île de Príncipe')}
        className="absolute inset-0 h-full w-full object-cover object-[42%_50%] md:object-center"
        fetchPriority="high"
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/45 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pb-28 pt-32 text-center md:pb-32">
        <h1 className="font-hero text-[2.9rem] font-normal leading-[1.02] text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          {tr('Um acolhimento caloroso', 'A warm welcome', 'Un accueil chaleureux')}
          <br />
          {tr('espera-o no Príncipe', 'awaits in Príncipe', 'vous attend à Príncipe')}
        </h1>
        <p className="mt-7 max-w-[38rem] text-base leading-relaxed text-white md:mt-9 md:text-xl md:leading-relaxed">
          {tr(
            'Descubra a ilha e sinta-se em casa. Uma casa de hóspedes rodeada de vegetação, em Santa Rosa, para explorar o Príncipe ao seu ritmo.',
            'Discover the island and feel at home. A guest house surrounded by vegetation, in Santa Rosa, from which to explore Príncipe at your own pace.',
            'Découvrez l’île et sentez-vous chez vous. Une maison d’hôtes entourée de végétation, à Santa Rosa, pour explorer Príncipe à votre rythme.',
          )}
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
