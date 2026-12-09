import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Eyebrow from './Eyebrow';

type L3 = [string, string, string];
interface Faq { id: string; q: L3; a: L3 }
interface Group { title: L3; items: Faq[] }

// Só respostas já presentes e coerentes com os dados confirmados do site.
// Cancelamento, animais e estacionamento ficaram de fora até serem confirmados com o cliente.
const GROUPS: Group[] = [
  {
    title: ['Reserva', 'Booking', 'Réservation'],
    items: [
      {
        id: 'confirm',
        q: ['O pedido confirma a reserva?', 'Does my enquiry confirm a reservation?', 'Ma demande confirme-t-elle la réservation ?'],
        a: ['Não. O pedido não confirma a reserva. A nossa equipa contacta-o para confirmar a disponibilidade e o preço final.', 'No. Your enquiry does not confirm a reservation. Our team will contact you to confirm availability and the final price.', 'Non. Votre demande ne confirme pas la réservation. Notre équipe vous contacte pour confirmer la disponibilité et le prix final.'],
      },
    ],
  },
  {
    title: ['Chegada e partida', 'Arrival & departure', 'Arrivée et départ'],
    items: [
      {
        id: 'hours',
        q: ['Quais são os horários de check-in e check-out?', 'What are the check-in and check-out times?', 'Quels sont les horaires d’arrivée et de départ ?'],
        a: ['O check-in é entre as 15:00 e as 20:00 e o check-out até às 11:00. Se precisar de chegar ou partir fora destes horários, contacte-nos com antecedência.', 'Check-in is between 15:00 and 20:00 and check-out is by 11:00. If you need to arrive or leave outside these times, please contact us in advance.', 'L’arrivée se fait entre 15h00 et 20h00 et le départ avant 11h00. Si vous devez arriver ou partir en dehors de ces horaires, contactez-nous à l’avance.'],
      },
      {
        id: 'transfer',
        q: ['Podem organizar o transfer desde o aeroporto?', 'Can you arrange an airport transfer?', 'Pouvez-vous organiser un transfert depuis l’aéroport ?'],
        a: ['O transfer privativo desde o aeroporto do Príncipe é feito sob pedido. Contacte-nos com antecedência para o combinar.', 'Private transfer from Príncipe airport is arranged on request. Please contact us in advance.', 'Le transfert privé depuis l’aéroport de Príncipe se fait sur demande. Merci de nous contacter à l’avance.'],
      },
    ],
  },
  {
    title: ['Durante a estadia', 'During your stay', 'Pendant votre séjour'],
    items: [
      {
        id: 'breakfast',
        q: ['O pequeno-almoço está incluído?', 'Is breakfast included?', 'Le petit-déjeuner est-il inclus ?'],
        a: ['Sim. Todas as opções de estadia incluem pequeno-almoço caseiro.', 'Yes. All stay options include homemade breakfast.', 'Oui. Toutes les options de séjour incluent un petit-déjeuner maison.'],
      },
      {
        id: 'wifi',
        q: ['Existe Wi-Fi?', 'Is Wi-Fi available?', 'Y a-t-il du Wi-Fi ?'],
        a: ['Sim, todas as opções incluem Wi-Fi.', 'Yes, all options include Wi-Fi.', 'Oui, toutes les options incluent le Wi-Fi.'],
      },
    ],
  },
];

export default function FAQSection() {
  const { lang, tr } = useLanguage();
  const [open, setOpen] = useState<string | null>(null);
  const i = lang === 'en' ? 1 : lang === 'fr' ? 2 : 0;

  return (
    <section id="faq" className="scroll-mt-16 bg-stone-50 py-16 md:scroll-mt-20 md:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <div className="flex justify-center"><Eyebrow>FAQ</Eyebrow></div>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-5xl">{tr('Perguntas frequentes', 'Frequently Asked Questions', 'Questions fréquentes')}</h2>
          <p className="mt-3 font-serif text-2xl italic text-stone-600">{tr('Tudo o que precisa de saber antes da estadia.', 'Everything you need to know before your stay.', 'Tout ce qu’il faut savoir avant votre séjour.')}</p>
        </div>

        <div className="mt-12 space-y-10">
          {GROUPS.map((g) => (
            <div key={g.title[0]}>
              <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">{g.title[i]}</h3>
              <ul className="border-t border-stone-200">
                {g.items.map((f) => {
                  const isOpen = open === f.id;
                  return (
                    <li key={f.id} className="border-b border-stone-200">
                      <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : f.id)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left">
                        <span className="font-serif text-xl text-stone-900 md:text-2xl">{f.q[i]}</span>
                        {isOpen ? <Minus className="h-4 w-4 shrink-0 text-forest" /> : <Plus className="h-4 w-4 shrink-0 text-forest" />}
                      </button>
                      {isOpen && <p className="pb-6 pr-8 font-light leading-relaxed text-stone-600">{f.a[i]}</p>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
