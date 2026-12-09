import React, { useState, useId } from 'react';
import { MessageCircle, Mail, Calendar, Users, BedDouble, CheckCircle2, ArrowRight, RotateCcw, Copy, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { pagePath } from '../lib/pages';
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
    <section id="reservar" className="relative scroll-mt-16 overflow-hidden bg-stone-50 py-16 text-stone-900 md:scroll-mt-20 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="mb-12 text-center">
          <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
            <span className="h-px w-8 bg-forest/40" />
            {tr('Planear a Estadia', 'Plan Your Stay', 'Planifier votre séjour')}
          </p>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-6xl">{tr('O seu tempo no Príncipe começa aqui.', 'Your time in Príncipe starts here.', 'Votre temps à Príncipe commence ici.')}</h2>
          <p className="mx-auto mt-4 max-w-xl text-base font-light text-stone-600 md:text-lg">{tr('Escolha as datas, o quarto e envie-nos o seu pedido. Teremos todo o gosto em ajudar a planear a estadia.', 'Choose your dates, select your room and send us your enquiry. We’ll be happy to help you plan your stay.', 'Choisissez vos dates, votre chambre et envoyez-nous votre demande. Nous serons heureux de vous aider à préparer votre séjour.')}</p>
        </div>

        {/* Booking Card */}
        <div className="bg-white text-stone-900 p-6 sm:p-10 border border-stone-200">
          
          {step !== 'success' && (
            <p className="mb-8 border-b border-stone-200 pb-5 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
              {tr('Passo', 'Step', 'Étape')} {step === 'dates' ? 1 : 2} {tr('de', 'of', 'sur')} 2 · <span className="text-stone-900">{step === 'dates' ? tr('A sua estadia', 'Your stay', 'Votre séjour') : tr('Os seus dados', 'Your details', 'Vos coordonnées')}</span>
            </p>
          )}

          {/* Step 1: Dates & Room */}
          {step === 'dates' && (
            <form onSubmit={handleDatesSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor={checkInId} className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 mb-2">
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
                    className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest text-stone-800 font-medium" 
                  />
                </div>

                <div>
                  <label htmlFor={checkOutId} className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 mb-2">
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
                    className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest text-stone-800 font-medium" 
                  />
                </div>

                <div>
                  <label htmlFor={guestsId} className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 mb-2">
                    <Users className="w-4 h-4 text-emerald-800" />
                    {t('booking.guests')}
                  </label>
                  <select 
                    id={guestsId}
                    value={Math.min(formData.guests, maxGuests)}
                    onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                    className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest text-stone-800 font-medium bg-white"
                  >
                    {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>{guestsLabel(n)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor={roomId} className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 mb-2">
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
                    className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest text-stone-800 font-medium bg-white"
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
              <div className="bg-stone-50 p-4 border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-center sm:text-left">
                  <span className="text-xs text-stone-500 font-medium block">
                    {tr('Duração estimada:', 'Duration:', 'Durée :')} {nights} {nights === 1 ? (tr('noite', 'night', 'nuit')) : (tr('noites', 'nights', 'nuits'))}
                  </span>
                  <span className="text-xs text-emerald-800 font-semibold">
                    ✓ {tr('Pequeno-almoço caseiro e Wi-Fi incluídos', 'Homemade breakfast and Wi-Fi included', 'Petit-déjeuner maison et Wi-Fi inclus')}
                  </span>
                </div>
                <div className="text-center sm:text-right">
                  <span className="text-xs text-stone-400 block">{t('booking.totalEstimated')}</span>
                  <span className="font-serif text-4xl text-stone-900">
                    {estimatedTotal} €
                  </span>
                </div>
              </div>
              <p className="text-xs font-light text-stone-500">
                {nights} × {pricePerNight} € · {tr('Estimativa ilustrativa. A disponibilidade e o preço final são confirmados pela nossa equipa.', 'Illustrative estimate. Availability and final price require confirmation by our team.', 'Estimation indicative. La disponibilité et le prix final sont confirmés par notre équipe.')}
              </p>

              <button 
                type="submit" 
                className="w-full py-4 bg-emerald-800 text-white font-semibold hover:bg-emerald-900 transition-colors flex items-center justify-center gap-2"
              >
                <span>{t('booking.nextBtn')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Step 2: Guest Details & Direct Sending */}
          {step === 'details' && (
            <div className="space-y-6">
              
              <div className="bg-emerald-50/80 border border-emerald-200/80 p-4 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-emerald-900">
                <div>
                  <span className="font-semibold">{room}</span> • {formData.checkIn} — {formData.checkOut} ({nights} {nights === 1 ? 'n.' : 'n.'})
                </div>
                <div className="font-extrabold text-base text-emerald-950">
                  {estimatedTotal} €
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor={nameId} className="block text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 mb-2">
                    {t('booking.fullName')}
                  </label>
                  <input 
                    id={nameId}
                    type="text" 
                    required 
                    placeholder={tr('ex: João Silva', 'e.g., John Smith', 'ex : Jean Dupont')}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest" 
                  />
                </div>

                <div>
                  <label htmlFor={phoneId} className="block text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 mb-2">
                    {t('booking.phone')}
                  </label>
                  <input 
                    id={phoneId}
                    type="tel" 
                    required 
                    placeholder={tr('ex: +351 912 345 678', 'e.g., +44 7700 900123', 'ex : +33 6 12 34 56 78')}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest" 
                  />
                </div>

                <div>
                  <label htmlFor={emailId} className="block text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 mb-2">
                    {t('booking.email')}
                  </label>
                  <input 
                    id={emailId}
                    type="email" 
                    required 
                    placeholder={tr('ex: joao@email.com', 'e.g., john@email.com', 'ex : jean@email.com')}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest" 
                  />
                </div>

                <div>
                  <label htmlFor={notesId} className="block text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 mb-2">
                    {t('booking.notes')}
                  </label>
                  <input 
                    id={notesId}
                    type="text" 
                    placeholder={tr('ex: Cama extra, transfer aeroporto, hora prevista...', 'e.g., Late check-in, airport pickup...', 'ex : arrivée tardive, transfert aéroport...')}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest" 
                  />
                </div>
              </div>

              <p className="border-l-2 border-forest bg-stone-50 px-4 py-3 text-xs leading-relaxed text-stone-600">
                {tr('O seu pedido não confirma a reserva. A nossa equipa contacta-o para confirmar a disponibilidade e o preço final.', 'Your enquiry does not confirm a reservation. Our team will contact you to confirm availability and the final price.', 'Votre demande ne confirme pas la réservation. Notre équipe vous contactera pour confirmer la disponibilité et le prix final.')}
              </p>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row gap-3">
                <button 
                  type="button" 
                  onClick={() => setStep('dates')}
                  className="sm:w-1/4 py-3.5 px-4 bg-stone-100 text-stone-700 font-semibold hover:bg-stone-200 transition-colors flex items-center justify-center gap-1.5 text-sm"
                >
                  <RotateCcw className="w-4 h-4" />
                  {t('booking.backBtn')}
                </button>

                <button 
                  type="button" 
                  onClick={handleWhatsAppSend}
                  disabled={!formData.name || !formData.phone}
                  className="sm:w-1/2 py-3.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold transition-colors flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>{tr('Enviar pedido por WhatsApp', 'Send Enquiry via WhatsApp', 'Envoyer la demande par WhatsApp')}</span>
                </button>

                <button 
                  type="button" 
                  onClick={handleEmailSend}
                  disabled={!formData.name || !formData.email}
                  className="sm:w-1/4 py-3.5 px-4 bg-stone-900 hover:bg-black text-white font-semibold transition-colors flex items-center justify-center gap-1.5 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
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
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 mb-2 tracking-tight">
                {tr('Pedido pronto para enviar', 'Your enquiry is ready', 'Votre demande est prête')}
              </h3>
              
              <p className="text-stone-600 text-sm sm:text-base max-w-md mx-auto mb-6">
                {tr('Confirme que enviou a mensagem por WhatsApp ou e-mail; se não, copie o resumo. A nossa equipa responde para confirmar a disponibilidade. Este pedido não é uma reserva confirmada.', 'Please check that you sent the message by WhatsApp or email; if not, copy the summary. Our team will reply to confirm availability. This enquiry is not a confirmed reservation.', 'Vérifiez que vous avez envoyé le message par WhatsApp ou e-mail ; sinon, copiez le résumé. Notre équipe vous répondra pour confirmer la disponibilité. Cette demande n’est pas une réservation confirmée.')}
              </p>

              {/* Reservation summary box */}
              <div className="bg-stone-50 border border-stone-200 p-5 text-left max-w-lg mx-auto mb-8">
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
                  <span className="text-stone-500">{tr('Quarto:', 'Room:', 'Chambre :')}</span>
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
                  className="px-6 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs sm:text-sm font-semibold transition-colors"
                >
                  {t('booking.newSimulation')}
                </button>
                <a 
                  href={pagePath('accommodation', lang)}
                  className="px-6 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  {tr('Ver os quartos', 'Explore Rooms', 'Voir les chambres')}
                </a>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
