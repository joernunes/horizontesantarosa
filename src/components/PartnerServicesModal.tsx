import { useId } from 'react';
import { X, UtensilsCrossed, Compass, Car, Stethoscope, CheckCircle2, Phone, MessageCircle, Clock, ShieldCheck, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { NICOLAS_PHONE } from '../config';

export interface PartnerDetails {
  id: string;
  iconName: string;
  titlePt: string;
  titleEn: string;
  partnerNamePt: string;
  partnerNameEn: string;
  badgePt: string;
  badgeEn: string;
  descriptionPt: string;
  descriptionEn: string;
  perksPt: string[];
  perksEn: string[];
  hoursPt: string;
  hoursEn: string;
  phone: string;
  whatsappMessagePt: string;
  whatsappMessageEn: string;
  logoUrl?: string;
  fr: { title: string; badge: string; description: string; perks: string[]; hours: string; whatsappMessage: string };
}

export const PARTNERS_DATA: Record<string, PartnerDetails> = {
  turismo: {
    id: 'turismo',
    iconName: 'tour',
    titlePt: 'Experiências, Trilhos & Viagens na Ilha',
    titleEn: 'Island Excursions, Trails & Guided Travel',
    partnerNamePt: 'Nicolas Travel Agency',
    partnerNameEn: 'Nicolas Travel Agency',
    logoUrl: '/images/nicolas_travel_logo.jpg',
    fr: {
      title: 'Expériences, sentiers & voyages sur l’île',
      badge: 'Agence de voyages & tours partenaire',
      description: 'Nicolas Travel Agency est notre partenaire voyages et tourisme. Elle propose des circuits guidés sur l’île, des visites de belvédères et de cascades, des transferts et un accompagnement attentionné pour profiter pleinement de votre séjour.',
      perks: [
        'Circuits et transferts pour les hôtes d’Horizonte Santa Rosa',
        'Excursions guidées d’une journée ou d’une demi-journée',
        'Aide personnalisée pour réserver sorties en bateau et randonnées',
        'Service multilingue',
      ],
      hours: 'Service client tous les jours de 08h30 à 20h00 (réservation 24h à l’avance)',
      whatsappMessage: 'Bonjour Nicolas Travel Agency ! Je suis client d’Horizonte Santa Rosa et j’aimerais des informations sur les excursions et les transferts.',
    },
    badgePt: 'Agência Oficial de Viagens & Tours',
    badgeEn: 'Official Travel & Tours Partner',
    descriptionPt: 'A Nicolas Travel Agency é o nosso parceiro oficial de viagens e turismo. Especializada em proporcionar experiências genuínas e inesquecíveis, disponibiliza roteiros guiados pela ilha, visitas a miradouros e cascatas, transfers pontuais e consultoria atenciosa para que aproveite cada instante da sua estadia com total conforto.',
    descriptionEn: 'Nicolas Travel Agency is our official travel and touring partner. Dedicated to creating memorable journeys, they offer guided island expeditions, waterfall walks, cultural immersion, private transfers, and concierge assistance for a seamless stay.',
    perksPt: [
      'Roteiros exclusivos e transfers diretos para hóspedes do Horizonte Santa Rosa',
      'Excursões guiadas de dia inteiro e meio-dia com guias credenciados',
      'Apoio personalizado para reserva de passeios de barco e trilhos na natureza',
      'Atendimento multilíngue dedicado e garantia de pontualidade'
    ],
    perksEn: [
      'Exclusive tailored itineraries and direct transfers for Horizonte Santa Rosa guests',
      'Full-day and half-day guided excursions with accredited island specialists',
      'Tailored booking support for coastal boat tours and rainforest hikes',
      'Attentive multilingual service and punctuality guarantee'
    ],
    hoursPt: 'Atendimento todos os dias das 08:30 às 20:00 (Reservas com 24h)',
    hoursEn: 'Customer service daily 08:30 - 20:00 (24h advance reservation)',
    phone: NICOLAS_PHONE,
    whatsappMessagePt: 'Olá Nicolas Travel Agency! Sou hóspede no Horizonte Santa Rosa e gostaria de informações sobre passeios, excursões e transfers.',
    whatsappMessageEn: 'Hello Nicolas Travel Agency! I am a guest at Horizonte Santa Rosa and would like details regarding guided tours, excursions, and transfers.',
  },
};

interface PartnerServicesModalProps {
  partnerId: string | null;
  onClose: () => void;
}

export default function PartnerServicesModal({ partnerId, onClose }: PartnerServicesModalProps) {
  const { lang, tr } = useLanguage();
  const titleId = useId();

  if (!partnerId || !PARTNERS_DATA[partnerId]) return null;

  const partner = PARTNERS_DATA[partnerId];

  const title = lang === 'en' ? partner.titleEn : lang === 'fr' ? partner.fr.title : partner.titlePt;
  const partnerName = lang === 'en' ? partner.partnerNameEn : partner.partnerNamePt;
  const badge = lang === 'en' ? partner.badgeEn : lang === 'fr' ? partner.fr.badge : partner.badgePt;
  const desc = lang === 'en' ? partner.descriptionEn : lang === 'fr' ? partner.fr.description : partner.descriptionPt;
  const perks = lang === 'en' ? partner.perksEn : lang === 'fr' ? partner.fr.perks : partner.perksPt;
  const hours = lang === 'en' ? partner.hoursEn : lang === 'fr' ? partner.fr.hours : partner.hoursPt;
  const whatsappMsg = lang === 'en' ? partner.whatsappMessageEn : lang === 'fr' ? partner.fr.whatsappMessage : partner.whatsappMessagePt;

  const handleWhatsApp = () => {
    const encoded = encodeURIComponent(whatsappMsg);
    window.open(`https://wa.me/${partner.phone}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  const getIcon = () => {
    switch (partner.iconName) {
      case 'restaurant': return <UtensilsCrossed className="w-6 h-6 text-emerald-800" />;
      case 'tour': return <Compass className="w-6 h-6 text-emerald-800" />;
      case 'car': return <Car className="w-6 h-6 text-emerald-800" />;
      case 'health': return <Stethoscope className="w-6 h-6 text-emerald-800" />;
      default: return null;
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 relative p-6 sm:p-8 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
          aria-label={tr('Fechar', 'Close', 'Fermer')}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pr-8">
          <div className="flex items-start gap-4">
            {partner.logoUrl ? (
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-stone-200 shadow-sm p-1 flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src={partner.logoUrl}
                  alt={partnerName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="p-3.5 bg-emerald-50 rounded-2xl shrink-0 border border-emerald-100">
                {getIcon()}
              </div>
            )}
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-100/70 text-emerald-800 text-[9px] sm:text-[10px] leading-none font-semibold uppercase tracking-wider mb-1.5">
                <ShieldCheck className="w-3 h-3" />
                {badge}
              </div>
              <h3 id={titleId} className="text-lg sm:text-xl text-stone-900 font-bold tracking-tight leading-tight">
                {title}
              </h3>
              <p className="text-[11px] sm:text-xs text-stone-500 font-medium mt-0.5 flex items-center gap-1.5 leading-tight">
                <MapPin className="w-3 h-3 text-stone-400" />
                {partnerName}
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-[13px] text-stone-600 font-light leading-snug mb-5">
          {desc}
        </p>

        {/* Key Perks */}
        <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200/80 mb-5">
          <h4 className="text-[10px] sm:text-[11px] leading-tight font-semibold uppercase tracking-wider text-stone-500 mb-2.5">
            {tr('Vantagens para Hóspedes', 'Advantages for Guests', 'Avantages pour nos hôtes')}
          </h4>
          <ul className="space-y-2">
            {perks.map((perk, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-[11px] sm:text-xs text-stone-700 font-normal leading-snug">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours & Logistics */}
        <div className="flex items-center gap-3 text-[10px] sm:text-[11px] text-stone-600 bg-emerald-50/50 p-3 rounded-xl border border-emerald-100 mb-5 leading-tight">
          <Clock className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{hours}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-stone-100">
          <button
            onClick={handleWhatsApp}
            className="flex-1 py-3 px-4 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-semibold flex items-center justify-center gap-2 text-[11px] sm:text-xs leading-tight transition-colors shadow-md"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>{tr('Falar com Parceiro no WhatsApp', 'Contact Partner via WhatsApp', 'Contacter le partenaire sur WhatsApp')}</span>
          </button>
          <a
            href={`tel:+${partner.phone}`}
            className="py-3 px-5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl font-semibold flex items-center justify-center gap-2 text-[11px] sm:text-xs leading-tight transition-colors"
          >
            <Phone className="w-4 h-4 text-stone-600" />
            <span>{tr('Ligar', 'Call Partner', 'Appeler')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
