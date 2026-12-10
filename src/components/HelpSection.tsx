import { useLanguage } from '../context/LanguageContext';
import { EMAIL, WHATSAPP_NUMBER } from '../config';

/** Need a Little Help? Contacto direto por WhatsApp e e-mail. */
export default function HelpSection() {
  const { tr } = useLanguage();
  return (
    <section className="bg-white py-16 text-center md:py-24">
      <div className="mx-auto max-w-2xl px-5">
        <h2 className="text-4xl text-stone-900 md:text-5xl">{tr('Precisa de ajuda?', 'Need a Little Help?', 'Un peu d’aide ?')}</h2>
        <p className="mt-4 font-light text-stone-600 md:text-lg">
          {tr('Escreva-nos e ajudamos a preparar a sua estadia.', 'Write to us and we will help you plan your stay.', 'Écrivez-nous et nous vous aiderons à préparer votre séjour.')}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
            className="bg-forest px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-emerald-900">WhatsApp</a>
          <a href={`mailto:${EMAIL}`}
            className="border border-forest px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-forest hover:text-white">
            {tr('E-mail', 'Email', 'E-mail')}
          </a>
        </div>
      </div>
    </section>
  );
}
