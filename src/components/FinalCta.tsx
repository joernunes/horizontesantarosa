import { useLanguage } from '../context/LanguageContext';
import { pagePath } from '../lib/pages';
import { WHATSAPP_NUMBER } from '../config';

/** 09 — Final conversion. */
export default function FinalCta() {
  const { tr, lang } = useLanguage();

  return (
    <section className="relative isolate flex min-h-[40svh] items-center justify-center overflow-hidden bg-forest text-center text-white">
      <img src="/images/guest-house-exterior.jpg" alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/50" />
      <div className="px-5 py-16 md:py-20">
        <h2 className="text-5xl md:text-7xl">{tr('A sua estadia no Príncipe começa aqui.', 'Your Stay in Príncipe Starts Here.', 'Votre séjour à Príncipe commence ici.')}</h2>
        <p className="mx-auto mt-5 max-w-xl font-light text-white/90 md:text-lg">
          {tr('Venha descobrir a ilha. Teremos todo o gosto em recebê-lo.', 'Come discover the island. We would be happy to welcome you.', 'Venez découvrir l’île. Nous serions heureux de vous accueillir.')}
        </p>
        <a href={pagePath('plan', lang) + '#reservar'} className="mt-9 inline-block bg-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-stone-100">
          {tr('Planear a Estadia', 'Plan Your Stay', 'Planifier votre séjour')}
        </a>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="mt-9 ml-0 inline-block border border-white/80 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-white hover:text-forest sm:ml-3">
          {tr('Contactar', 'Contact Us', 'Nous contacter')}
        </a>
      </div>
    </section>
  );
}
