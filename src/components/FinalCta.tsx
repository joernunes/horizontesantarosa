import { useLanguage } from '../context/LanguageContext';
import { pagePath } from '../lib/pages';
import { WHATSAPP_NUMBER } from '../config';

/** 09 — Final conversion. */
export default function FinalCta() {
  const { tr, lang } = useLanguage();

  return (
    <section className="relative isolate flex items-center justify-center overflow-hidden bg-forest text-center text-white">
      <img src="/images/panoramic-view.jpg" alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/50" />
      <div className="px-5 py-12 md:py-14">
        <h2 className="text-3xl md:text-5xl">{tr('A sua estadia no Príncipe começa aqui.', 'Your Stay in Príncipe Starts Here.', 'Votre séjour à Príncipe commence ici.')}</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm font-light text-white/90 md:text-base">
          {tr('Venha descobrir a ilha. Teremos todo o gosto em recebê-lo.', 'Come discover the island. We would be happy to welcome you.', 'Venez découvrir l’île. Nous serions heureux de vous accueillir.')}
        </p>
        <div className="mt-6 inline-grid auto-cols-fr grid-flow-row gap-3 sm:grid-flow-col">
        <a href={pagePath('plan', lang) + '#reservar'} className="block bg-white px-7 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-stone-100">
          {tr('Planear a Estadia', 'Plan Your Stay', 'Planifier votre séjour')}
        </a>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="block border border-white/80 px-7 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-white hover:text-forest sm:ml-3">
          {tr('Contactar', 'Contact Us', 'Nous contacter')}
        </a>
        </div>
      </div>
    </section>
  );
}
