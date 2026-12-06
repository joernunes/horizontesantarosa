import React, { useState, useId } from 'react';
import { MessageCircle, Mail, Calendar, Users, BedDouble, CheckCircle2, ArrowRight, RotateCcw, Copy, Check, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ROOMS, EMAIL, WHATSAPP_NUMBER, type RoomId } from '../config';

interface BookingData {
  checkIn: string;
  checkOut: string;
  guests: number;
  room: RoomId;
  name: string;
  email: string;
  phone: string;
  notes: string;
}

const roomName = (id: RoomId, lang: 'pt' | 'en' | 'fr') => ROOMS[id].name[lang];

export default function BookingSection() {
  const { lang, t, tr } = useLanguage();
  const [step, setStep] = useState<'dates' | 'details' | 'success'>('dates');
  const [copied, setCopied] = useState(false);
  
  const checkInId = useId();
  const checkOutId = useId();
  const guestsId = useId();
  const roomId = useId();
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const notesId = useId();

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date(tomorrow);
  dayAfter.setDate(dayAfter.getDate() + 2);

  const formatDateForInput = (d: Date) => d.toISOString().split('T')[0];

  const [formData, setFormData] = useState<BookingData>({
    checkIn: formatDateForInput(tomorrow),
    checkOut: formatDateForInput(dayAfter),
    guests: 2,
    room: 'standard' as RoomId,
    name: '',
    email: '',
    phone: '',
    notes: '',
  });

  const calculateNights = () => {
    if (!formData.checkIn || !formData.checkOut) return 1;
    const start = new Date(formData.checkIn);
    const end = new Date(formData.checkOut);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const nights = calculateNights();
  const pricePerNight = ROOMS[formData.room].price;
  const maxGuests = ROOMS[formData.room].capacity;
  const guestsLabel = (n: number) => `${n} ${n === 1 ? tr('Hóspede', 'Guest', 'Voyageur') : tr('Hóspedes', 'Guests', 'Voyageurs')}`;
  const room = roomName(formData.room, lang);
  const estimatedTotal = nights * pricePerNight;

  const handleDatesSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('details');
  };

  const generateReservationText = () => {
    if (lang === 'en') {
      return `Hello Horizonte Santa Rosa! I would like to request a booking:
• Room: ${room}
• Check-in: ${formData.checkIn}
• Check-out: ${formData.checkOut} (${nights} ${nights === 1 ? 'night' : 'nights'})
• Guests: ${guestsLabel(formData.guests)}
• Guest Name: ${formData.name || 'To confirm'}
• Phone/WhatsApp: ${formData.phone || 'To confirm'}
• Email: ${formData.email || 'To confirm'}
• Estimated Total: ${estimatedTotal}€ (Homemade breakfast included)
${formData.notes ? `• Special Requests: ${formData.notes}` : ''}`;
    }

    if (lang === 'fr') {
      return `Bonjour Horizonte Santa Rosa ! Je souhaite faire une demande de réservation :
• Hébergement : ${room}
• Arrivée : ${formData.checkIn}
• Départ : ${formData.checkOut} (${nights} ${nights === 1 ? 'nuit' : 'nuits'})
• Voyageurs : ${guestsLabel(formData.guests)}
• Nom : ${formData.name || 'À confirmer'}
• Téléphone/WhatsApp : ${formData.phone || 'À confirmer'}
• E-mail : ${formData.email || 'À confirmer'}
• Estimation : ${estimatedTotal}€ (petit-déjeuner maison inclus)
${formData.notes ? `• Remarques : ${formData.notes}` : ''}`;
    }

    return `Olá Horizonte Santa Rosa! Gostaria de solicitar uma reserva:
• Quarto: ${room}
• Check-in: ${formData.checkIn}
• Check-out: ${formData.checkOut} (${nights} ${nights === 1 ? 'noite' : 'noites'})
• Hóspedes: ${guestsLabel(formData.guests)}
• Nome: ${formData.name || 'A confirmar'}
• Contacto: ${formData.phone || 'A confirmar'}
• Email: ${formData.email || 'A confirmar'}
• Estimativa: ${estimatedTotal}€ (com pequeno-almoço incluído)
${formData.notes ? `• Observações: ${formData.notes}` : ''}`;
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(generateReservationText());
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer');
    setStep('success');
  };

  const handleEmailSend = () => {
    const subject = encodeURIComponent(
      tr(`Pedido de Reserva - ${room} (${formData.checkIn})`, `Booking Inquiry - ${room} (${formData.checkIn})`, `Demande de réservation - ${room} (${formData.checkIn})`)
    );
    const body = encodeURIComponent(generateReservationText());
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStep('success');
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(generateReservationText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="reservar" className="py-24 bg-stone-900 text-stone-100 relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '36px 36px' }} 
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-800 text-stone-300 text-xs font-semibold tracking-wider uppercase mb-3 border border-stone-700">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            {t('booking.badge')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            {t('booking.title')}
          </h2>
          <p className="text-stone-400 text-base md:text-lg font-light max-w-xl mx-auto">
            {t('booking.subtitle')}
          </p>
        </div>

        {/* Booking Card */}
        <div className="bg-white text-stone-900 rounded-3xl p-6 sm:p-10 shadow-2xl border border-stone-200">
          
          {/* Progress Indicator */}
          <div className="grid grid-cols-3 items-start gap-2 mb-8 pb-6 border-b border-stone-100 text-center sm:flex sm:items-center sm:justify-between sm:text-left sm:text-sm">
            <div className="flex min-w-0 flex-col items-center gap-1 sm:flex-row sm:gap-2">
              <span className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center font-semibold text-xs transition-colors ${
                step === 'dates' ? 'bg-emerald-800 text-white' : 'bg-emerald-100 text-emerald-800'
              }`}>
                1
              </span>
              <span className={`max-w-full break-words text-[11px] leading-tight sm:text-sm ${step === 'dates' ? 'font-semibold text-stone-900' : 'text-stone-500'}`}>
                {t('booking.step1')}
              </span>
            </div>
            <div className="hidden h-0.5 flex-1 mx-3 bg-stone-200 sm:block" />
            <div className="flex min-w-0 flex-col items-center gap-1 sm:flex-row sm:gap-2">
              <span className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center font-semibold text-xs transition-colors ${
                step === 'details' ? 'bg-emerald-800 text-white' : step === 'success' ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-100 text-stone-400'
              }`}>
                2
              </span>
              <span className={`max-w-full break-words text-[11px] leading-tight sm:text-sm ${step === 'details' ? 'font-semibold text-stone-900' : 'text-stone-500'}`}>
                {t('booking.step2')}
              </span>
            </div>
            <div className="hidden h-0.5 flex-1 mx-3 bg-stone-200 sm:block" />
            <div className="flex min-w-0 flex-col items-center gap-1 sm:flex-row sm:gap-2">
              <span className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center font-semibold text-xs transition-colors ${
                step === 'success' ? 'bg-emerald-800 text-white' : 'bg-stone-100 text-stone-400'
              }`}>
                3
              </span>
              <span className={`max-w-full break-words text-[11px] leading-tight sm:text-sm ${step === 'success' ? 'font-semibold text-stone-900' : 'text-stone-500'}`}>
                {t('booking.step3')}
              </span>
            </div>
          </div>

          {/* Step 1: Dates & Room */}
          {step === 'dates' && (
            <form onSubmit={handleDatesSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor={checkInId} className="flex items-center gap-2 text-sm font-semibold text-stone-700 mb-2">
                    <Calendar className="w-4 h-4 text-emerald-800" />
                    {t('booking.checkIn')}
                  </label>
                  <input 
                    id={checkInId}
                    type="date" 
                    required 
                    min={formatDateForInput(today)}
                    value={formData.checkIn}
                    onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-800 text-stone-800 font-medium" 
                  />
                </div>

                <div>
                  <label htmlFor={checkOutId} className="flex items-center gap-2 text-sm font-semibold text-stone-700 mb-2">
                    <Calendar className="w-4 h-4 text-emerald-800" />
                    {t('booking.checkOut')}
                  </label>
                  <input 
                    id={checkOutId}
                    type="date" 
                    required 
                    min={formData.checkIn || formatDateForInput(tomorrow)}
                    value={formData.checkOut}
                    onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-800 text-stone-800 font-medium" 
                  />
                </div>

                <div>
                  <label htmlFor={guestsId} className="flex items-center gap-2 text-sm font-semibold text-stone-700 mb-2">
                    <Users className="w-4 h-4 text-emerald-800" />
                    {t('booking.guests')}
                  </label>
                  <select 
                    id={guestsId}
                    value={Math.min(formData.guests, maxGuests)}
                    onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-800 text-stone-800 font-medium bg-white"
                  >
                    {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>{guestsLabel(n)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor={roomId} className="flex items-center gap-2 text-sm font-semibold text-stone-700 mb-2">
                    <BedDouble className="w-4 h-4 text-emerald-800" />
                    {t('booking.room')}
                  </label>
                  <select 
                    id={roomId}
                    value={formData.room}
                    onChange={(e) => {
                      const r = e.target.value as RoomId;
                      setFormData({ ...formData, room: r, guests: Math.min(formData.guests, ROOMS[r].capacity) });
                    }}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-800 text-stone-800 font-medium bg-white"
                  >
                    {(Object.keys(ROOMS) as RoomId[]).map((id) => (
                      <option key={id} value={id}>
                        {roomName(id, lang)} ({ROOMS[id].price}€{tr('/noite', '/night', '/nuit')})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Price Estimate Banner */}
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-center sm:text-left">
                  <span className="text-xs text-stone-500 font-medium block">
                    {tr('Duração estimada:', 'Duration:', 'Durée :')} {nights} {nights === 1 ? (tr('noite', 'night', 'nuit')) : (tr('noites', 'nights', 'nuits'))}
                  </span>
                  <span className="text-xs text-emerald-800 font-semibold">
                    ✓ {tr('Pequeno-almoço caseiro e Wi-Fi incluídos', 'Homemade breakfast & High-speed Wi-Fi included', 'Petit-déjeuner maison et Wi-Fi inclus')}
                  </span>
                </div>
                <div className="text-center sm:text-right">
                  <span className="text-xs text-stone-400 block">{t('booking.totalEstimated')}</span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                    {estimatedTotal} €
                  </span>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full py-4 bg-emerald-800 text-white rounded-xl font-semibold hover:bg-emerald-900 transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <span>{t('booking.nextBtn')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Step 2: Guest Details & Direct Sending */}
          {step === 'details' && (
            <div className="space-y-6">
              
              <div className="bg-emerald-50/80 border border-emerald-200/80 p-4 rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-emerald-900">
                <div>
                  <span className="font-semibold">{room}</span> • {formData.checkIn} — {formData.checkOut} ({nights} {nights === 1 ? 'n.' : 'n.'})
                </div>
                <div className="font-extrabold text-base text-emerald-950">
                  {estimatedTotal} €
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor={nameId} className="block text-sm font-semibold text-stone-700 mb-2">
                    {t('booking.fullName')}
                  </label>
                  <input 
                    id={nameId}
                    type="text" 
                    required 
                    placeholder={tr('ex: João Silva', 'e.g., John Smith', 'ex : Jean Dupont')}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-800" 
                  />
                </div>

                <div>
                  <label htmlFor={phoneId} className="block text-sm font-semibold text-stone-700 mb-2">
                    {t('booking.phone')}
                  </label>
                  <input 
                    id={phoneId}
                    type="tel" 
                    required 
                    placeholder={tr('ex: +351 912 345 678', 'e.g., +44 7700 900123', 'ex : +33 6 12 34 56 78')}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-800" 
                  />
                </div>

                <div>
                  <label htmlFor={emailId} className="block text-sm font-semibold text-stone-700 mb-2">
                    {t('booking.email')}
                  </label>
                  <input 
                    id={emailId}
                    type="email" 
                    required 
                    placeholder={tr('ex: joao@email.com', 'e.g., john@email.com', 'ex : jean@email.com')}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-800" 
                  />
                </div>

                <div>
                  <label htmlFor={notesId} className="block text-sm font-semibold text-stone-700 mb-2">
                    {t('booking.notes')}
                  </label>
                  <input 
                    id={notesId}
                    type="text" 
                    placeholder={tr('ex: Cama extra, transfer aeroporto, hora prevista...', 'e.g., Late check-in, airport pickup...', 'ex : arrivée tardive, transfert aéroport...')}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-800" 
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row gap-3">
                <button 
                  type="button" 
                  onClick={() => setStep('dates')}
                  className="sm:w-1/4 py-3.5 px-4 bg-stone-100 text-stone-700 rounded-xl font-semibold hover:bg-stone-200 transition-colors flex items-center justify-center gap-1.5 text-sm"
                >
                  <RotateCcw className="w-4 h-4" />
                  {t('booking.backBtn')}
                </button>

                <button 
                  type="button" 
                  onClick={handleWhatsAppSend}
                  disabled={!formData.name || !formData.phone}
                  className="sm:w-1/2 py-3.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-semibold transition-colors shadow-md flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>{t('booking.sendWhatsApp')}</span>
                </button>

                <button 
                  type="button" 
                  onClick={handleEmailSend}
                  disabled={!formData.name || !formData.email}
                  className="sm:w-1/4 py-3.5 px-4 bg-stone-900 hover:bg-black text-white rounded-xl font-semibold transition-colors shadow-md flex items-center justify-center gap-1.5 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Mail className="w-4 h-4" />
                  <span>{t('booking.sendEmail')}</span>
                </button>
              </div>

              {(!formData.name || (!formData.phone && !formData.email)) && (
                <p className="text-center text-xs text-stone-500 font-light">
                  {tr('* Preencha o seu nome e contacto (telefone ou email) para ativar os botões de envio direto.', '* Fill in your name and contact (phone or email) to activate the sending buttons.', '* Indiquez votre nom et un contact (téléphone ou e-mail) pour activer les boutons d’envoi.')}
                </p>
              )}
            </div>
          )}

          {/* Step 3: Confirmation State */}
          {step === 'success' && (
            <div className="text-center py-6 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-5 shadow-sm">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 mb-2 tracking-tight">
                {t('booking.successTitle')}
              </h3>
              
              <p className="text-stone-600 text-sm sm:text-base max-w-md mx-auto mb-6">
                {t('booking.successDesc')}
              </p>

              {/* Reservation summary box */}
              <div className="bg-stone-50 border border-stone-200 rounded-xl p-5 text-left max-w-lg mx-auto mb-8">
                <div className="flex items-center justify-between mb-3 border-b border-stone-200/80 pb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    {tr('Resumo do Pedido', 'Inquiry Summary', 'Résumé de la demande')}
                  </span>
                  <button
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 hover:text-emerald-800 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span className="text-emerald-700 font-semibold">{t('location.copied')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t('booking.copySummary')}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-y-2 text-xs sm:text-sm text-stone-700">
                  <span className="text-stone-500">{tr('Acomodação:', 'Room:', 'Hébergement :')}</span>
                  <span className="font-semibold text-stone-900">{room}</span>
                  <span className="text-stone-500">{tr('Check-in / Out:', 'Dates:', 'Dates :')}</span>
                  <span>{formData.checkIn} — {formData.checkOut} ({nights} n.)</span>
                  <span className="text-stone-500">{tr('Hóspede:', 'Guest:', 'Voyageur :')}</span>
                  <span>{formData.name || (tr('Hóspede', 'Guest', 'Voyageur'))} ({guestsLabel(formData.guests)})</span>
                  <span className="text-stone-500">{t('booking.totalEstimated')}:</span>
                  <span className="font-extrabold text-stone-900">{estimatedTotal} €</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button 
                  onClick={() => setStep('dates')}
                  className="px-6 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs sm:text-sm font-semibold transition-colors"
                >
                  {t('booking.newSimulation')}
                </button>
                <a 
                  href="#alojamento"
                  className="px-6 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs sm:text-sm font-semibold transition-colors shadow-sm"
                >
                  {tr('Ver Mais Fotos dos Quartos', 'Explore Rooms', 'Voir les hébergements')}
                </a>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
