import { useLanguage } from '../context/LanguageContext';
import Eyebrow from './Eyebrow';

/** 05 — Discover Príncipe: imagem de impacto e introdução curta; só informação confirmada. */
export default function Discover() {
  const { tr } = useLanguage();

  return (
    <section id="descobrir" className="relative isolate overflow-hidden bg-forest py-24 text-white md:py-40">
      <img
        src="/images/panoramic-view.jpg"
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-forest/60" />
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <div className="flex justify-center"><Eyebrow light>{tr('Descobrir o Príncipe', 'Discover Príncipe', 'Découvrir Príncipe')}</Eyebrow></div>
        <h2 className="mt-5 text-4xl md:text-6xl">
          {tr('A casa é o ponto de partida. A ilha é o convite.', 'The house is the starting point. The island is the invitation.', 'La maison est le point de départ. L’île est l’invitation.')}
        </h2>
        <p className="mt-6 text-base font-light leading-relaxed text-white/90 md:text-lg">
          {tr(
            'Em Santa Rosa, entre a natureza, ajudamos a organizar roteiros, trilhos e transporte com a nossa agência parceira. Tudo sob pedido, para viver o Príncipe ao seu ritmo.',
            'In Santa Rosa, among lush nature, we help arrange tours, nature trails and transport with our partner agency. Everything on request, so you can experience Príncipe at your own pace.',
            'À Santa Rosa, au cœur de la nature, nous aidons à organiser circuits, sentiers nature et transport avec notre agence partenaire. Le tout sur demande, pour vivre Príncipe à votre rythme.',
          )}
        </p>
        <a href="#servicos" className="mt-9 inline-block border border-white/80 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-white hover:text-forest">
          {tr('Descobrir a Ilha', 'Discover the Island', 'Découvrir l’île')}
        </a>
      </div>
    </section>
  );
}
