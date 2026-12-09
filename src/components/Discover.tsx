import { useLanguage } from '../context/LanguageContext';
import Eyebrow from './Eyebrow';
import { pagePath } from '../lib/pages';

/** 05 — Discover Príncipe: imagem de impacto e introdução curta; só informação confirmada. */
export default function Discover({ showCta = true }: { showCta?: boolean }) {
  const { tr, lang } = useLanguage();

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
          {tr('Para além da estadia, descubra o Príncipe.', 'Beyond the Stay, Discover Príncipe.', 'Au-delà du séjour, découvrez Príncipe.')}
        </h2>
        <p className="mt-6 text-base font-light leading-relaxed text-white/90 md:text-lg">
          {tr(
            'Uma ilha com paisagens, natureza e histórias por descobrir. Em Santa Rosa, entre a natureza, ajudamos a organizar roteiros, trilhos e transporte com a nossa agência parceira. Tudo sob pedido, para viver o Príncipe ao seu ritmo.',
            'A remarkable island with landscapes, nature and stories waiting to be discovered. In Santa Rosa, among lush nature, we help arrange tours, nature trails and transport with our partner agency. Everything on request, so you can experience Príncipe at your own pace.',
            'Une île remarquable, avec des paysages, de la nature et des histoires à découvrir. À Santa Rosa, au cœur de la nature, nous aidons à organiser circuits, sentiers nature et transport avec notre agence partenaire. Le tout sur demande, pour vivre Príncipe à votre rythme.',
          )}
        </p>
        {showCta && (
          <a href={pagePath('discover', lang)} className="mt-9 inline-block border border-white/80 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-white hover:text-forest">
          {tr('Descobrir a Ilha', 'Discover the Island', 'Découvrir l’île')}
        </a>
        )}
      </div>
    </section>
  );
}
