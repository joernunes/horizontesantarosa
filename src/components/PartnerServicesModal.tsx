import { useEffect, useId } from 'react';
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
    badgePt: 'Agência de Viagens & Tours',
    badgeEn: 'Travel & Tours Partner',
    descriptionPt: 'A Nicolas Travel Agency é a nossa agência parceira de viagens e turismo. Especializada em proporcionar experiências genuínas e inesquecíveis, disponibiliza roteiros guiados pela ilha, visitas a miradouros e cascatas, transfers pontuais e consultoria atenciosa para que aproveite cada instante da sua estadia com total conforto.',
    descriptionEn: 'Nicolas Travel Agency is our travel and touring partner. Dedicated to creating memorable journeys, they offer guided island expeditions, waterfall walks, cultural immersion, private transfers, and concierge assistance for a seamless stay.',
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

  // Esc fecha o modal e o fundo não faz scroll enquanto está aberto.
  useEffect(() => {
    if (!partnerId) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [partnerId, onClose]);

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
      className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/60 p-0 backdrop-blur-sm animate-in fade-in duration-200 sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        className="relative max-h-[92svh] w-full max-w-xl overflow-y-auto bg-white shadow-2xl animate-in slide-in-from-bottom-4 duration-300 sm:max-h-[90svh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-10 p-2 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900"
          aria-label={tr('Fechar', 'Close', 'Fermer')}
        >
          <X className="h-5 w-5" />
        </button>

        {/* Cabeçalho */}
        <div className="bg-stone-50 px-6 pb-6 pt-8 sm:px-10 sm:pt-10">
          <div className="flex items-center gap-4">
            {partner.logoUrl ? (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden border border-stone-200 bg-white p-1 sm:h-20 sm:w-20">
                <img src={partner.logoUrl} alt={partnerName} referrerPolicy="no-referrer" className="h-full w-full object-contain" />
              </div>
            ) : (
              <div className="shrink-0 border border-emerald-100 bg-emerald-50 p-4">{getIcon()}</div>
            )}
            <div className="min-w-0 pr-6">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
                <ShieldCheck className="h-3.5 w-3.5" />
                {badge}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-stone-500">
                <MapPin className="h-3.5 w-3.5 text-stone-400" />
                {partnerName}
              </p>
            </div>
          </div>
          <h3 id={titleId} className="mt-6 text-3xl leading-tight text-stone-900 sm:text-4xl">{title}</h3>
        </div>

        <div className="px-6 pb-8 pt-6 sm:px-10 sm:pb-10">
          <p className="font-light leading-relaxed text-stone-600 sm:text-[17px]">{desc}</p>

          {/* Vantagens */}
          <h4 className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500">
            {tr('Vantagens para Hóspedes', 'Advantages for Guests', 'Avantages pour nos hôtes')}
          </h4>
          <ul className="mt-3 divide-y divide-stone-200 border-y border-stone-200">
            {perks.map((perk, idx) => (
              <li key={idx} className="flex items-start gap-3 py-3.5 text-[15px] leading-snug text-stone-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 flex items-start gap-3 text-sm leading-snug text-stone-600">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
            <span>{hours}</span>
          </p>

          {/* Ações */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleWhatsApp}
              className="flex flex-1 items-center justify-center gap-2 bg-forest px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-emerald-900"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{tr('Falar no WhatsApp', 'Message on WhatsApp', 'Écrire sur WhatsApp')}</span>
            </button>
            <a
              href={`tel:+${partner.phone}`}
              className="flex items-center justify-center gap-2 border border-forest px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-white"
            >
              <Phone className="h-4 w-4" />
              <span>{tr('Ligar', 'Call', 'Appeler')}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
