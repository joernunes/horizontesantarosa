import { useLanguage } from '../context/LanguageContext';
import Eyebrow from './Eyebrow';

/** Your Stay, Made Simple: chegada, transfer e serviços, em texto simples e sem botões. */
export default function Arrival() {
  const { tr } = useLanguage();

  const blocks = [
    {
      title: tr('Como Chegar', 'Getting Here', 'Venir jusqu’ici'),
      text: tr(
        'A Horizonte Santa Rosa fica em Santa Rosa, na ilha do Príncipe. Contacte a nossa equipa para receber as indicações de chegada.',
        'Horizonte Santa Rosa is in Santa Rosa, on Príncipe Island. Contact our team for directions and arrival information.',
        'Horizonte Santa Rosa se trouve à Santa Rosa, sur l’île de Príncipe. Contactez notre équipe pour les indications d’arrivée.',
      ),
    },
    {
      title: tr('Transfers do Aeroporto', 'Airport Transfers', 'Transferts aéroport'),
      text: tr(
        'Os transfers privativos desde o aeroporto do Príncipe organizam-se sob pedido. Contacte-nos com antecedência.',
        'Private transfers from Príncipe Airport can be arranged upon request. Please contact us in advance.',
        'Les transferts privés depuis l’aéroport de Príncipe peuvent être organisés sur demande. Merci de nous contacter à l’avance.',
      ),
    },
    {
      title: tr('Durante a Estadia', 'During Your Stay', 'Pendant votre séjour'),
      text: tr(
        'Pequeno-almoço caseiro, Wi-Fi e água quente. Refeições, aluguer de viatura e outros apoios organizam-se sob pedido.',
        'Homemade breakfast, Wi-Fi and hot water. Meals, vehicle rental and additional assistance can be arranged upon request.',
        'Petit-déjeuner maison, Wi-Fi et eau chaude. Repas, location de véhicule et autres services sur demande.',
      ),
    },
  ];

  return (
    <section id="chegada" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Eyebrow>{tr('A Estadia', 'Your Stay', 'Votre séjour')}</Eyebrow>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-5xl">{tr('A sua estadia, simples.', 'Your Stay, Made Simple', 'Un séjour en toute simplicité')}</h2>
          <p className="mt-3 font-serif text-2xl italic text-stone-600">
            {tr('Tudo o que precisa para se sentir bem, da chegada à partida.', 'Everything you need to feel comfortable, from arrival to departure.', 'Tout pour vous sentir bien, de l’arrivée au départ.')}
          </p>
        </div>
        <div className="mt-12 grid gap-10 border-t border-stone-200 pt-10 md:grid-cols-3 md:gap-14">
          {blocks.map((b) => (
            <div key={b.title}>
              <h3 className="text-3xl text-stone-900">{b.title}</h3>
              <p className="mt-3 font-light leading-relaxed text-stone-600">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
