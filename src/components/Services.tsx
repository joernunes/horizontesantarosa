import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PartnerServicesModal from './PartnerServicesModal';
import { WHATSAPP_NUMBER } from '../config';
import Eyebrow from './Eyebrow';

export default function Services() {
  const { t, tr } = useLanguage();
  const [activePartnerId, setActivePartnerId] = useState<string | null>(null);

  const services = [
    {
      id: 'turismo',
      title: tr('Experiências & Viagens', 'Excursions & Travel', 'Excursions & voyages'),
      description: tr('Roteiros exclusivos, trilhos pela natureza e transfers com a nossa agência parceira Nicolas Travel Agency.', 'Curated tours, hiking trails, and airport transfers powered by our partner Nicolas Travel Agency.', 'Circuits, sentiers et transferts avec notre agence partenaire Nicolas Travel Agency.'),
      icon: 'tour',
      isPartner: true,
      partnerLogo: '/images/nicolas_travel_logo.jpg',
      partnerName: 'Nicolas Travel Agency',
      badge: 'Nicolas Travel Agency',
    },
    {
      id: 'restaurante',
      title: t('services.gastronomy.title'),
      description: t('services.gastronomy.desc'),
      icon: 'restaurant',
      isPartner: true,
      badge: tr('Sob pedido', 'On request', 'Sur demande'),
    },
    {
      id: 'mobilidade',
      title: t('services.mobility.title'),
      description: t('services.mobility.desc'),
      icon: 'car',
      isPartner: true,
      badge: tr('Sob pedido', 'On request', 'Sur demande'),
    },
    {
      id: 'saude',
      title: t('services.health.title'),
      description: t('services.health.desc'),
      icon: 'health',
      isPartner: true,
      badge: tr('Sob pedido', 'On request', 'Sur demande'),
    },
  ];

  const handleCard = (id: string) => {
    if (id === 'turismo') {
      setActivePartnerId(id);
      return;
    }
    const labels: Record<string, [string, string, string]> = {
      restaurante: ['refeições / restaurantes', 'meals / restaurants', 'repas / restaurants'],
      mobilidade: ['transporte / aluguer de viatura', 'transport / car rental', 'transport / location de voiture'],
      saude: ['informação de saúde', 'healthcare information', 'informations santé'],
    };
    const label = labels[id] ? tr(...labels[id]) : id;
    const text = (tr('Olá! Gostaria de ajuda com: ', 'Hello! I would like some help with: ', 'Bonjour ! J’aimerais de l’aide pour : ')) + label;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="servicos" className="bg-stone-50 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <Eyebrow>{tr('Os Detalhes', 'The Details', 'Les détails')}</Eyebrow>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-6xl">
            {tr('O acolhimento está nos detalhes.', 'The Welcome Is in the Details', 'L’accueil est dans les détails')}
          </h2>
          <p className="mt-5 font-light leading-relaxed text-stone-600 md:text-lg">{t('services.subtitle')}</p>
        </div>

        <ul className="mt-14 border-t border-stone-200">
          {services.map((service) => (
            <li key={service.id} className="border-b border-stone-200">
              <button
                type="button"
                onClick={() => handleCard(service.id)}
                className="group grid w-full gap-3 py-8 text-left md:grid-cols-12 md:items-center md:gap-10"
              >
                <h3 className="text-3xl text-stone-900 transition-colors group-hover:text-forest md:col-span-4">{service.title}</h3>
                <p className="font-light leading-relaxed text-stone-600 md:col-span-6">{service.description}</p>
                <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest md:col-span-2 md:justify-end">
                  {service.id === 'turismo' ? tr('Ver mais', 'Details', 'Détails') : tr('Perguntar', 'Ask us', 'Nous demander')}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            </li>
          ))}
        </ul>

        <PartnerServicesModal partnerId={activePartnerId} onClose={() => setActivePartnerId(null)} />
      </div>
    </section>
  );
}
