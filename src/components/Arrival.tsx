import { useLanguage } from '../context/LanguageContext';
import Eyebrow from './Eyebrow';
import { pagePath } from '../lib/pages';

/** 07 — Arrival & Services: três blocos editoriais, só com informação confirmada. */
export default function Arrival() {
  const { tr, lang } = useLanguage();

  const blocks = [
    {
      title: tr('Como Chegar', 'Getting Here', 'Venir jusqu’ici'),
      text: tr(
        'A Horizonte fica em Santa Rosa, na ilha do Príncipe. Contacte-nos para receber as indicações de chegada.',
        'Horizonte is in Santa Rosa, on Príncipe Island. Contact us for arrival directions.',
        'Horizonte se trouve à Santa Rosa, sur l’île de Príncipe. Contactez-nous pour les indications d’arrivée.',
      ),
      href: pagePath('plan', lang) + '#localizacao',
      cta: tr('Ver localização', 'See location', 'Voir la localisation'),
    },
    {
      title: tr('Transfers', 'Transfers', 'Transferts'),
      text: tr(
        'O transfer privativo a partir do aeroporto do Príncipe é feito sob pedido, por isso convém combiná-lo connosco com antecedência.',
        'Private transfer from Príncipe airport is arranged on request, so please coordinate it with us in advance.',
        'Le transfert privé depuis l’aéroport de Príncipe se fait sur demande ; merci de le convenir avec nous à l’avance.',
      ),
      href: pagePath('plan', lang) + '#reservar',
      cta: tr('Pedir transfer', 'Ask about transfer', 'Demander un transfert'),
    },
    {
      title: tr('Durante a Estadia', 'During Your Stay', 'Pendant votre séjour'),
      text: tr(
        'Pequeno-almoço caseiro, Wi-Fi e água quente. Refeições, aluguer de viatura e outros apoios organizam-se sob pedido.',
        'Homemade breakfast, Wi-Fi and hot water. Meals, car rental and other support are arranged on request.',
        'Petit-déjeuner maison, Wi-Fi et eau chaude. Repas, location de voiture et autres services sur demande.',
      ),
      href: pagePath('discover', lang) + '#servicos',
      cta: tr('Ver serviços', 'See services', 'Voir les services'),
    },
  ];

  return (
    <section id="chegada" className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <Eyebrow>{tr('Chegada e Serviços', 'Arrival & Services', 'Arrivée et services')}</Eyebrow>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-6xl">
            {tr('Chegar a uma ilha sem incertezas.', 'Arriving on an island, without the guesswork.', 'Arriver sur une île sans incertitude.')}
          </h2>
        </div>
        <div className="mt-14 grid gap-10 border-t border-stone-200 pt-10 md:grid-cols-3 md:gap-14">
          {blocks.map((b) => (
            <div key={b.title}>
              <h3 className="text-3xl text-stone-900">{b.title}</h3>
              <p className="mt-3 font-light leading-relaxed text-stone-600">{b.text}</p>
              <a href={b.href} className="mt-5 inline-block border-b border-forest pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest hover:border-forest/60 hover:text-forest">
                {b.cta}
              </a>
            </div>
          ))}
        </div>
        <a href={pagePath('plan', lang)} className="mt-12 inline-block bg-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-emerald-900">
          {tr('Planear a Chegada', 'Plan Your Arrival', 'Planifier votre arrivée')}
        </a>
      </div>
    </section>
  );
}
