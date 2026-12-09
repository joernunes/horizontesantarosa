import { useState, useEffect } from 'react';
import { MessageCircle, X, Send, PhoneCall } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { WHATSAPP_NUMBER } from '../config';

interface FloatingWhatsAppProps {
  raised?: boolean;
  phoneNumber?: string;
}

export default function FloatingWhatsApp({
  phoneNumber = WHATSAPP_NUMBER,
  raised = false,
}: FloatingWhatsAppProps) {
  const { lang, t, tr } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const defaultMsg = tr('Olá! Gostaria de obter mais informações sobre a estadia no Horizonte Santa Rosa.', 'Hello! I would like to inquire about room availability and stays at Horizonte Santa Rosa.', 'Bonjour ! J’aimerais des informations sur les disponibilités et les séjours à Horizonte Santa Rosa.');

  useEffect(() => {
    setCustomMsg(defaultMsg);
  }, [lang]);

  const handleSend = () => {
    const encoded = encodeURIComponent(customMsg || defaultMsg);
    window.open(`https://wa.me/${phoneNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className={`fixed ${raised ? 'bottom-24' : 'bottom-6'} right-6 z-50 flex flex-col items-end`}>
      {/* Quick Chat Popup */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-white rounded-xl shadow-2xl border border-stone-200 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="bg-emerald-800 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="Horizonte Santa Rosa"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-contain bg-white p-0.5 border border-emerald-600 shadow-sm"
              />
              <div>
                <h4 className="font-semibold text-sm">{t('chat.header')}</h4>
                <p className="text-xs text-emerald-200 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                  {t('chat.online')}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-emerald-200 hover:text-white transition-colors p-1 rounded-lg"
              aria-label={tr('Fechar', 'Close', 'Fermer')}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Bubble Simulation */}
          <div className="p-4 bg-stone-50 space-y-3">
            <div className="bg-white p-3.5 rounded-xl rounded-tl-none shadow-sm border border-stone-100 max-w-[85%] text-xs sm:text-sm text-stone-800">
              <p className="font-semibold text-emerald-900 mb-1">
                {tr('Equipa de Reservas', 'Guest Reservations Team', 'Équipe de réservations')}
              </p>
              {t('chat.agentGreeting')}
              <span className="block text-[10px] text-stone-400 text-right mt-1.5">
                {tr('Agora', 'Just now', 'À l’instant')}
              </span>
            </div>
          </div>

          {/* Input Area */}
          <div className="p-3.5 bg-white border-t border-stone-100">
            <textarea
              rows={2}
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              placeholder={t('chat.placeholder')}
              className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-800 resize-none text-stone-800"
            />
            <div className="flex justify-between items-center mt-2">
              <a
                href={`tel:+${phoneNumber}`}
                className="text-xs text-stone-500 hover:text-emerald-800 flex items-center gap-1 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                {t('chat.callDirect')}
              </a>
              <button
                onClick={handleSend}
                className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                {t('chat.chatBtn')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2.5 bg-emerald-800 hover:bg-emerald-900 text-white px-4 py-3.5 rounded-full shadow-xl hover:scale-105 transition-all duration-300 border border-emerald-700/50"
        aria-label={tr('Abrir WhatsApp', 'Open WhatsApp', 'Ouvrir WhatsApp')}
      >
        <MessageCircle className="w-6 h-6 shrink-0 fill-current" />
        <span className="hidden sm:inline font-semibold text-sm">
          {isOpen ? (tr('Fechar', 'Close', 'Fermer')) : t('chat.floatingBtn')}
        </span>
        <span className="relative flex h-2.5 w-2.5 sm:hidden">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-200" />
        </span>
      </button>
    </div>
  );
}
