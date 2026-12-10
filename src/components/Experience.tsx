import { useLanguage } from '../context/LanguageContext';
import Eyebrow from './Eyebrow';
import { pagePath } from '../lib/pages';

/** 04 — The Experience of Staying: serviços confirmados apresentados como momentos da estadia. */
export default function Experience() {
  const { tr, lang } = useLanguage();

  const moments = [
    {
      title: tr('Manhãs com pequeno-almoço caseiro', 'Mornings with homemade breakfast', 'Matins avec petit-déjeuner maison'),
      text: tr('O dia começa à mesa, com pequeno-almoço caseiro incluído em todos os quartos.', 'The day starts at the table, with homemade breakfast included in every room.', 'La journée commence à table, avec un petit-déjeuner maison inclus dans toutes les chambres.'),
    },
    {
      title: tr('Regressar ao descanso', 'Coming back to rest', 'Retrouver le repos'),
      text: tr('Água quente e Wi-Fi para o fim de um dia a descobrir a ilha.', 'Hot water and Wi-Fi for the end of a day exploring the island.', 'Eau chaude et Wi-Fi pour la fin d’une journée à explorer l’île.'),
    },
    {
      title: tr('Chegar sem preocupações', 'Arriving with ease', 'Arriver l’esprit tranquille'),
      text: tr('Transfer privativo a partir do aeroporto do Príncipe, sob pedido, para começar a estadia com calma.', 'Private transfer from Príncipe airport on request, so your stay starts calmly.', 'Transfert privé depuis l’aéroport de Príncipe sur demande, pour bien commencer le séjour.'),
    },
  ];

  return (
    <section id="estadia" className="bg-stone-50 py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20">
        <div className="lg:order-2 lg:col-span-5">
          <img
            src="/images/guest-house-facade.jpg"
            alt={tr('Fachada e alpendre da casa de hóspedes', 'Guest house facade and front porch', 'Façade et porche de la maison d’hôtes')}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
        <div className="lg:order-1 lg:col-span-7">
          <Eyebrow>{tr('A Experiência de Ficar', 'The Experience of Staying', 'L’expérience du séjour')}</Eyebrow>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-6xl">
            {tr('São as pequenas coisas que fazem uma estadia.', 'It’s the Little Things That Make a Stay.', 'Ce sont les petites choses qui font un séjour.')}
          </h2>
          <ol className="mt-12 divide-y divide-stone-300/70 border-y border-stone-300/70">
            {moments.map((m, i) => (
              <li key={m.title} className="grid gap-2 py-7 md:grid-cols-[3rem_1fr] md:gap-6">
                <span className="font-serif text-2xl text-forest">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-2xl text-stone-900 md:text-3xl">{m.title}</h3>
                  <p className="mt-2 font-light leading-relaxed text-stone-600">{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <a href={pagePath('discover', lang) + '#servicos'} className="mt-10 inline-block border-b border-forest pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:border-forest/60 hover:text-forest">
            {tr('Descobrir os Nossos Serviços', 'Discover Our Services', 'Découvrir nos services')}
          </a>
        </div>
      </div>
    </section>
  );
}
