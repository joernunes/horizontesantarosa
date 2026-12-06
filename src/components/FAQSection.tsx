import { useState } from 'react';
import { ChevronDown, Clock, Coffee, ShieldCheck, PawPrint, Car, Wifi, HelpCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FAQItem {
  id: string;
  category: 'regras' | 'servicos' | 'estadia';
  questionPt: string;
  questionEn: string;
  questionFr: string;
  answerPt: string;
  answerEn: string;
  answerFr: string;
  icon: typeof Clock;
}

const faqs: FAQItem[] = [
  {
    id: 'checkin-checkout',
    category: 'regras',
    questionPt: 'Quais são os horários de Check-in e Check-out?',
    questionEn: 'What are the Check-in and Check-out hours?',
    answerPt: 'O check-in realiza-se entre as 15:00 e as 20:00. O check-out deve ser efetuado até às 11:00. Caso necessite de chegar ou partir fora destes horários, contacte-nos com antecedência para verificarmos a possibilidade de early check-in ou late check-out.',
    answerEn: 'Check-in is between 15:00 and 20:00. Check-out is until 11:00. If you require arrival or departure outside these hours, please let us know beforehand to arrange early check-in or late check-out whenever available.',
    questionFr: 'Quels sont les horaires d’arrivée et de départ ?',
    answerFr: 'L’arrivée se fait entre 15h00 et 20h00. Le départ doit avoir lieu avant 11h00. Si vous devez arriver ou partir en dehors de ces horaires, contactez-nous à l’avance pour étudier la possibilité d’une arrivée anticipée ou d’un départ tardif.',
    icon: Clock,
  },
  {
    id: 'pequeno-almoco',
    category: 'servicos',
    questionPt: 'O pequeno-almoço está incluído na diária?',
    questionEn: 'Is breakfast included in the room rate?',
    answerPt: 'Sim! Todas as opções de estadia incluem pequeno-almoço caseiro.',
    answerEn: 'Yes! All stay options include homemade breakfast.',
    questionFr: 'Le petit-déjeuner est-il inclus ?',
    answerFr: 'Oui ! Toutes les options de séjour incluent un petit-déjeuner maison.',
    icon: Coffee,
  },
  {
    id: 'cancelamento',
    category: 'regras',
    questionPt: 'Qual é a política de cancelamento?',
    questionEn: 'What is your cancellation policy?',
    answerPt: 'Poderá cancelar a sua reserva sem qualquer custo até 5 dias antes da data de check-in. Para cancelamentos posteriores ou em caso de não comparência, será cobrada a primeira noite da estadia.',
    answerEn: 'You can cancel free of charge up to 5 days before your check-in date. For later cancellations or no-shows, the first night of the stay will be charged.',
    questionFr: 'Quelle est la politique d’annulation ?',
    answerFr: 'Annulation gratuite jusqu’à 5 jours avant la date d’arrivée. Pour toute annulation tardive ou en cas de non-présentation, la première nuit est facturée.',
    icon: ShieldCheck,
  },
  {
    id: 'animais',
    category: 'regras',
    questionPt: 'São permitidos animais de estimação (Pet-Friendly)?',
    questionEn: 'Are pets allowed (Pet-Friendly)?',
    answerPt: 'Sim! Aceitamos animais de estimação dóceis de pequeno e médio porte mediante aviso prévio aquando da reserva, para podermos preparar as comodidades necessárias nas áreas ajardinadas.',
    answerEn: 'Yes! Well-behaved small to medium-sized pets are welcome upon advance notice during booking, so we can prepare any garden amenities needed.',
    questionFr: 'Les animaux de compagnie sont-ils acceptés ?',
    answerFr: 'Oui ! Les animaux dociles de petite et moyenne taille sont acceptés sur préavis lors de la réservation, afin que nous puissions préparer les espaces extérieurs.',
    icon: PawPrint,
  },
  {
    id: 'estacionamento',
    category: 'servicos',
    questionPt: 'Existe estacionamento no local?',
    questionEn: 'Is there free parking on-site?',
    answerPt: 'Sim, dispomos de parque de estacionamento privativo e gratuito no interior da propriedade, com espaço para carros e carrinhas, sem necessidade de reserva prévia.',
    answerEn: 'Yes, we have private and free gated parking inside the estate grounds with plenty of space for cars and vans—no advance reservation needed.',
    questionFr: 'Y a-t-il un parking sur place ?',
    answerFr: 'Oui, nous disposons d’un parking privé et gratuit à l’intérieur de la propriété, avec de la place pour voitures et fourgonnettes, sans réservation préalable.',
    icon: Car,
  },
  {
    id: 'internet',
    category: 'estadia',
    questionPt: 'Existe Wi-Fi?',
    questionEn: 'Is there Wi-Fi?',
    answerPt: 'Sim, todas as opções incluem internet Wi-Fi.',
    answerEn: 'Yes, all options include Wi-Fi internet.',
    questionFr: 'Y a-t-il du Wi-Fi ?',
    answerFr: 'Oui, toutes les options incluent une connexion Wi-Fi.',
    icon: Wifi,
  },
];

export default function FAQSection() {
  const { lang, t, tr } = useLanguage();
  const [openId, setOpenId] = useState<string | null>('checkin-checkout');
  const [filter, setFilter] = useState<'todos' | 'regras' | 'servicos' | 'estadia'>('todos');

  const filteredFaqs = filter === 'todos' ? faqs : faqs.filter((item) => item.category === filter);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-stone-100/70 border-t border-stone-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-200 text-stone-700 text-xs font-semibold tracking-wider uppercase mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-800" />
            {t('faq.badge')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4 tracking-tight">
            {t('faq.title')}
          </h2>
          <p className="text-stone-600 text-base md:text-lg font-light max-w-2xl mx-auto">
            {t('faq.subtitle')}
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            <button
              onClick={() => setFilter('todos')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                filter === 'todos'
                  ? 'bg-emerald-800 text-white shadow-sm'
                  : 'bg-white text-stone-700 hover:bg-stone-200'
              }`}
            >
              {t('faq.filterAll')}
            </button>
            <button
              onClick={() => setFilter('regras')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                filter === 'regras'
                  ? 'bg-emerald-800 text-white shadow-sm'
                  : 'bg-white text-stone-700 hover:bg-stone-200'
              }`}
            >
              {t('faq.filterRules')}
            </button>
            <button
              onClick={() => setFilter('servicos')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                filter === 'servicos'
                  ? 'bg-emerald-800 text-white shadow-sm'
                  : 'bg-white text-stone-700 hover:bg-stone-200'
              }`}
            >
              {t('faq.filterServices')}
            </button>
            <button
              onClick={() => setFilter('estadia')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                filter === 'estadia'
                  ? 'bg-emerald-800 text-white shadow-sm'
                  : 'bg-white text-stone-700 hover:bg-stone-200'
              }`}
            >
              {t('faq.filterStay')}
            </button>
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const Icon = faq.icon;
            const isOpen = openId === faq.id;
            const question = lang === 'en' ? faq.questionEn : lang === 'fr' ? faq.questionFr : faq.questionPt;
            const answer = lang === 'en' ? faq.answerEn : lang === 'fr' ? faq.answerFr : faq.answerPt;

            return (
              <div
                key={faq.id}
                className="bg-white rounded-xl border border-stone-200/80 shadow-sm overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(faq.id)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left hover:bg-stone-50/60 transition-colors"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5 pr-4">
                    <div className={`p-2.5 rounded-xl shrink-0 transition-colors ${
                      isOpen ? 'bg-emerald-800 text-white' : 'bg-stone-100 text-stone-700'
                    }`}>
                      <Icon className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                    <span className="text-base md:text-lg font-bold text-stone-900 tracking-tight">
                      {question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-emerald-800' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 pt-1 md:px-6 text-stone-600 text-sm md:text-base font-light leading-relaxed border-t border-stone-100 animate-in fade-in duration-200">
                    <p>{answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Callout box */}
        <div className="mt-12 p-6 bg-emerald-50 rounded-xl border border-emerald-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-lg font-bold text-emerald-950 mb-1 tracking-tight">
              {tr('Tem alguma questão específica?', 'Have a special question?', 'Une question particulière ?')}
            </h4>
            <p className="text-sm text-emerald-800 font-light">
              {tr('A nossa equipa está sempre disponível para ajudar a preparar a sua estadia ideal.', 'Our family team is here to assist with custom requests, dietary needs, or itineraries.', 'Notre équipe est à votre disposition pour préparer votre séjour idéal.')}
            </p>
          </div>
          <a
            href="#reservar"
            className="shrink-0 px-6 py-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-sm font-semibold transition-colors shadow-sm"
          >
            {tr('Fale Connosco', 'Contact Us', 'Contactez-nous')}
          </a>
        </div>

      </div>
    </section>
  );
}
