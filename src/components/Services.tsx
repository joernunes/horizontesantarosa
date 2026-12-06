import { useState } from 'react';
import { UtensilsCrossed, Stethoscope, Compass, Car, ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PartnerServicesModal from './PartnerServicesModal';
import { WHATSAPP_NUMBER } from '../config';

export default function Services() {
  const { lang, t, tr } = useLanguage();
  const [activePartnerId, setActivePartnerId] = useState<string | null>(null);

  const services = [
    {
      id: 'turismo',
      title: tr('Experiências & Viagens', 'Excursions & Travel', 'Excursions & voyages'),
      description: tr('Roteiros exclusivos, trilhos pela natureza e transfers com a nossa agência parceira oficial Nicolas Travel Agency.', 'Curated tours, hiking trails, and airport transfers powered by our official partner Nicolas Travel Agency.', 'Circuits, sentiers et transferts avec notre agence partenaire Nicolas Travel Agency.'),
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

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'restaurant': return <UtensilsCrossed className="w-7 h-7" />;
      case 'health': return <Stethoscope className="w-7 h-7" />;
      case 'tour': return <Compass className="w-7 h-7" />;
      case 'car': return <Car className="w-7 h-7" />;
      default: return null;
    }
  };

  return (
    <section id="servicos" className="py-24 bg-stone-100/80 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-emerald-800 font-semibold tracking-wider uppercase text-xs sm:text-sm mb-3">
            {t('services.badge')}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6 tracking-tight">
            {t('services.title')}
          </h2>
          <p className="text-stone-600 text-base md:text-lg font-light leading-relaxed">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div 
              key={service.id}
              onClick={() => handleCard(service.id)}
              className="bg-white p-7 rounded-xl shadow-sm border border-stone-200/80 hover:shadow-xl hover:border-emerald-700/30 transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  {service.partnerLogo ? (
                    <div className="w-14 h-14 bg-white rounded-xl border border-stone-200 p-1 flex items-center justify-center overflow-hidden shadow-sm group-hover:scale-110 group-hover:border-emerald-600 transition-all duration-300">
                      <img
                        src={service.partnerLogo}
                        alt={service.partnerName || service.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-14 h-14 bg-emerald-50 text-emerald-800 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-800 group-hover:text-white transition-all duration-300">
                      {getIcon(service.icon)}
                    </div>
                  )}
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
                    service.partnerLogo 
                      ? 'bg-blue-50 text-blue-900 border-blue-200' 
                      : 'text-emerald-800 bg-emerald-50 border-emerald-100'
                  }`}>
                    {service.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-stone-900 mb-3 group-hover:text-emerald-800 transition-colors tracking-tight">
                  {service.title}
                </h3>
                
                <p className="text-stone-600 font-light text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>
              </div>
              
              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-400 uppercase tracking-wider flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  {t('services.partnerBadge')}
                </span>
                <span className="text-xs font-semibold text-emerald-700 group-hover:text-emerald-900 flex items-center gap-1">
                  {service.id === 'turismo' ? (tr('Ver mais', 'Details', 'Détails')) : (tr('Perguntar', 'Ask us', 'Nous demander'))}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for partner details */}
        <PartnerServicesModal
          partnerId={activePartnerId}
          onClose={() => setActivePartnerId(null)}
        />

      </div>
    </section>
  );
}
