import { useState, useId, useEffect, useRef, type FormEvent } from 'react';
import { MessageCircle, Mail, ArrowRight, Copy, Check, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { pagePath } from '../lib/pages';
import { ROOMS, EMAIL, WHATSAPP_NUMBER, WEB3FORMS_KEY, WEB3FORMS_ENDPOINT, EMAIL_BOOKING_ENABLED, type RoomId } from '../config';

type Step = 'stay' | 'details' | 'review' | 'sent';
type Channel = 'whatsapp' | 'email';

interface BookingData {
  checkIn: string;
  checkOut: string;
  guests: number;
  room: RoomId;
  name: string;
  email: string;
  phone: string;
  country: string;
  notes: string;
}

const fmt = (d: Date) => d.toISOString().split('T')[0];
const input = 'w-full border border-stone-300 px-4 py-3 text-stone-800 focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest';
const label = 'mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-stone-600';

const initialRoom = (): RoomId => {
  const r = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('room') : null;
  return r && r in ROOMS ? (r as RoomId) : 'standard';
};

export default function BookingSection() {
  const { lang, tr } = useLanguage();
  const [step, setStep] = useState<Step>('stay');
  const cardRef = useRef<HTMLDivElement>(null);
  const firstStep = useRef(true);

  // Ao mudar de passo, mantém o ecrã na área do formulário (o conteúdo muda de altura e a página saltava).
  useEffect(() => {
    if (firstStep.current) { firstStep.current = false; return; }
    const el = step === 'sent' ? document.getElementById('reservar') : cardRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top < 80 || top > window.innerHeight * 0.5) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [step]);
  const [channel, setChannel] = useState<Channel>('whatsapp');
  const [agreed, setAgreed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [sentVia, setSentVia] = useState<'app' | 'web'>('app');
  const [summaryOpen, setSummaryOpen] = useState(false);
  const ids = {
    in: useId(), out: useId(), guests: useId(), room: useId(),
    name: useId(), email: useId(), phone: useId(), country: useId(), notes: useId(),
  };

  const today = new Date();
  const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
  const dayAfter = new Date(today); dayAfter.setDate(today.getDate() + 3);

  const [f, setF] = useState<BookingData>({
    checkIn: fmt(tomorrow), checkOut: fmt(dayAfter), guests: 2, room: initialRoom(),
    name: '', email: '', phone: '', country: '', notes: '',
  });
  const set = (patch: Partial<BookingData>) => setF((p) => ({ ...p, ...patch }));

  const nights = (() => {
    const d = Math.ceil((new Date(f.checkOut).getTime() - new Date(f.checkIn).getTime()) / 86400000);
    return d > 0 ? d : 1;
  })();
  const room = ROOMS[f.room];
  const roomLabel = room.name[lang];
  const maxGuests = room.capacity;
  const total = nights * room.price;
  const guestsLabel = (n: number) => `${n} ${n === 1 ? tr('Hóspede', 'Guest', 'Voyageur') : tr('Hóspedes', 'Guests', 'Voyageurs')}`;
  const nightsLabel = `${nights} ${nights === 1 ? tr('noite', 'night', 'nuit') : tr('noites', 'nights', 'nuits')}`;
  const dateLabel = (iso: string) => new Date(iso + 'T00:00:00').toLocaleDateString(lang === 'pt' ? 'pt-PT' : lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const inclNote = tr('Pequeno-almoço e Wi-Fi incluídos', 'Breakfast & Wi-Fi included', 'Petit-déjeuner et Wi-Fi inclus');
  const disclaimer = tr('O preço final e a disponibilidade estão sujeitos a confirmação pela nossa equipa.', 'Final price and availability are subject to confirmation by our team.', 'Le prix final et la disponibilité sont soumis à confirmation par notre équipe.');

  const message = () => {
    const L = lang === 'en'
      ? ['Hello Horizonte Santa Rosa! I would like to send a booking enquiry:', 'Room', 'Check-in', 'Check-out', 'Guests', 'Name', 'WhatsApp', 'Email', 'Country', 'Estimated total', 'Requests']
      : lang === 'fr'
      ? ['Bonjour Horizonte Santa Rosa ! Je souhaite envoyer une demande de réservation :', 'Chambre', 'Arrivée', 'Départ', 'Voyageurs', 'Nom', 'WhatsApp', 'E-mail', 'Pays', 'Estimation', 'Demandes']
      : ['Olá Horizonte Santa Rosa! Gostaria de enviar um pedido de reserva:', 'Quarto', 'Check-in', 'Check-out', 'Hóspedes', 'Nome', 'WhatsApp', 'Email', 'País', 'Estimativa', 'Pedidos'];
    return [
      L[0],
      `• ${L[1]}: ${roomLabel}`,
      `• ${L[2]}: ${f.checkIn}`,
      `• ${L[3]}: ${f.checkOut} (${nightsLabel})`,
      `• ${L[4]}: ${guestsLabel(f.guests)}`,
      `• ${L[5]}: ${f.name}`,
      `• ${L[6]}: ${f.phone}`,
      `• ${L[7]}: ${f.email}`,
      `• ${L[8]}: ${f.country}`,
      `• ${L[9]}: ${total}€`,
      ...(f.notes ? [`• ${L[10]}: ${f.notes}`] : []),
    ].join('\n');
  };

  const next = (to: Step) => (e: FormEvent) => { e.preventDefault(); setStep(to); };

  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (!agreed || sending) return;
    setError(false);
    if (channel === 'whatsapp') {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message())}`, '_blank', 'noopener,noreferrer');
      setSentVia('app');
      setStep('sent');
      return;
    }
    const subjectText = tr(`Pedido de reserva - ${roomLabel} (${f.checkIn})`, `Booking enquiry - ${roomLabel} (${f.checkIn})`, `Demande de réservation - ${roomLabel} (${f.checkIn})`);
    if (!WEB3FORMS_KEY) {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(message())}`;
      setSentVia('app');
      setStep('sent');
      return;
    }
    if (honeypot) { setSentVia('web'); setStep('sent'); return; } // robô: finge sucesso
    setSending(true);
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: subjectText,
          from_name: 'Horizonte Santa Rosa (site)',
          name: f.name,
          email: f.email,
          message: message(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) { setSentVia('web'); setStep('sent'); } else setError(true);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(message());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const stepTitle: Record<Exclude<Step, 'sent'>, [string, string]> = {
    stay: [tr('A sua estadia', 'Your Stay', 'Votre séjour'), '1'],
    details: [tr('Os seus dados', 'Guest Details', 'Vos coordonnées'), '2'],
    review: [tr('Rever e enviar', 'Review & Send', 'Vérifier et envoyer'), '3'],
  };

  const Row = ({ k, v, onEdit }: { k: string; v: string; onEdit?: () => void }) => (
    <div className="flex items-baseline justify-between gap-4 border-b border-stone-200 py-3 text-sm">
      <dt className="text-stone-500">{k}</dt>
      <dd className="text-right font-medium text-stone-900">{v}</dd>
    </div>
  );

  const Summary = () => (
    <div className="border border-stone-200 bg-stone-50 p-6">
      <h3 className="text-2xl text-stone-900">{tr('A sua estadia', 'Your Stay', 'Votre séjour')}</h3>
      <dl className="mt-3">
        <Row k={tr('Quarto', 'Room', 'Chambre')} v={roomLabel} />
        <Row k="Check-in" v={dateLabel(f.checkIn)} />
        <Row k="Check-out" v={dateLabel(f.checkOut)} />
        <Row k={tr('Hóspedes', 'Guests', 'Voyageurs')} v={guestsLabel(f.guests)} />
        <Row k={`${nights} × ${room.price} €`} v={`${total} €`} />
        <Row k={tr('Pequeno-almoço e Wi-Fi', 'Breakfast & Wi-Fi', 'Petit-déjeuner et Wi-Fi')} v={tr('Incluídos', 'Included', 'Inclus')} />
      </dl>
      <div className="mt-5 flex items-baseline justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">{tr('Total estimado', 'Estimated total', 'Total estimé')}</span>
        <span className="font-serif text-4xl text-stone-900">{total} €</span>
      </div>
      <p className="mt-3 text-xs font-light leading-relaxed text-stone-500">{disclaimer}</p>
    </div>
  );

  const primary = 'flex w-full items-center justify-center gap-2 bg-forest px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50';
  const ghost = 'border border-stone-300 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-stone-700 transition-colors hover:bg-stone-100';

  return (
    <section id="reservar" className="relative scroll-mt-16 bg-stone-50 py-16 text-stone-900 md:scroll-mt-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
            <span className="h-px w-8 bg-forest/40" />
            {tr('Planear a Estadia', 'Plan Your Stay', 'Planifier votre séjour')}
          </p>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-6xl">
            {tr('O seu tempo no Príncipe começa aqui.', 'Your time in Príncipe starts here.', 'Votre temps à Príncipe commence ici.')}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base font-light text-stone-600 md:text-lg">
            {tr('Escolha as datas, o quarto e envie-nos o seu pedido. Teremos todo o gosto em ajudar a planear a estadia.', 'Choose your dates, select your room and send us your enquiry. We’ll be happy to help you plan your stay.', 'Choisissez vos dates, votre chambre et envoyez-nous votre demande. Nous serons heureux de vous aider à préparer votre séjour.')}
          </p>
        </div>

        {step === 'sent' ? (
          <div className="mx-auto max-w-2xl border border-stone-200 bg-white p-6 sm:p-10">
            <h3 className="text-3xl text-stone-900 md:text-4xl">{sentVia === 'web' ? tr('Pedido enviado', 'Enquiry sent', 'Demande envoyée') : tr('Falta só enviar a mensagem', 'One last step: send your message', 'Plus qu’à envoyer le message')}</h3>
            <p className="mt-3 font-light text-stone-600">
              {sentVia === 'web'
                ? tr('Recebemos o seu pedido por e-mail. A nossa equipa vai analisá-lo e responder-lhe.', 'We received your enquiry by email. Our team will review it and reply to you.', 'Nous avons reçu votre demande par e-mail. Notre équipe l’examinera et vous répondra.')
                : channel === 'whatsapp'
                ? tr('Abrimos o WhatsApp com o seu pedido preenchido. Reveja e envie a mensagem.', 'WhatsApp opened with your enquiry prefilled. Review and send the message.', 'WhatsApp s’est ouvert avec votre demande préremplie. Vérifiez et envoyez le message.')
                : tr('Abrimos o seu e-mail com o pedido preenchido. Reveja e envie a mensagem.', 'Your email app opened with your enquiry prefilled. Review and send the message.', 'Votre messagerie s’est ouverte avec la demande préremplie. Vérifiez et envoyez le message.')}
            </p>
            <ol className="mt-8 space-y-5 border-t border-stone-200 pt-8">
              {[
                sentVia === 'web'
                  ? [tr('Pedido recebido', 'Enquiry received', 'Demande reçue'), tr('O seu pedido chegou à Horizonte Santa Rosa.', 'Your enquiry has reached Horizonte Santa Rosa.', 'Votre demande est parvenue à Horizonte Santa Rosa.')]
                  : [tr('Envia a mensagem', 'You send the message', 'Vous envoyez le message'), tr('O pedido chega à Horizonte Santa Rosa.', 'Your enquiry reaches Horizonte Santa Rosa.', 'Votre demande parvient à Horizonte Santa Rosa.')],
                [tr('Verificamos a disponibilidade', 'We check availability', 'Nous vérifions la disponibilité'), tr('A equipa confirma a disponibilidade e o preço final.', 'The team checks availability and confirms the final price.', 'L’équipe vérifie la disponibilité et confirme le prix final.')],
                [tr('Recebe a confirmação', 'You receive confirmation', 'Vous recevez la confirmation'), tr('A confirmação da reserva chega diretamente da nossa equipa.', 'Your reservation is confirmed directly by our team.', 'La confirmation vous parvient directement de notre équipe.')],
              ].map(([t1, t2], i) => (
                <li key={t1} className="grid grid-cols-[2rem_1fr] gap-3">
                  <span className="font-serif text-2xl text-forest">{i + 1}</span>
                  <div><p className="font-medium text-stone-900">{t1}</p><p className="text-sm font-light text-stone-600">{t2}</p></div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-xs text-stone-500">{tr('Este pedido ainda não é uma reserva confirmada.', 'This enquiry is not yet a confirmed reservation.', 'Cette demande n’est pas encore une réservation confirmée.')}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={copy} className={`${ghost} flex items-center justify-center gap-2`}>
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? tr('Copiado!', 'Copied!', 'Copié !') : tr('Copiar resumo', 'Copy summary', 'Copier le résumé')}
              </button>
              <button type="button" onClick={() => { setStep('stay'); setAgreed(false); }} className={ghost}>{tr('Novo pedido', 'New enquiry', 'Nouvelle demande')}</button>
              <a href={pagePath('accommodation', lang)} className={`${primary} sm:w-auto`}>{tr('Ver os quartos', 'Explore Rooms', 'Voir les chambres')}</a>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-5 lg:items-start">
            {/* Resumo: recolhível no telemóvel */}
            <div className="lg:order-2 lg:col-span-2">
              <button type="button" onClick={() => setSummaryOpen(!summaryOpen)} aria-expanded={summaryOpen}
                className="flex w-full items-center justify-between border border-stone-200 bg-white px-5 py-4 text-left lg:hidden">
                <span className="text-sm text-stone-700">{roomLabel} · {nightsLabel}</span>
                <span className="flex items-center gap-2 font-serif text-2xl text-stone-900">{total} € <ChevronDown className={`h-4 w-4 transition-transform ${summaryOpen ? 'rotate-180' : ''}`} /></span>
              </button>
              <div className={`${summaryOpen ? 'mt-3 block' : 'hidden'} lg:sticky lg:top-24 lg:mt-0 lg:block`}><Summary /></div>
            </div>

            <div ref={cardRef} className="scroll-mt-24 border border-stone-200 bg-white p-6 sm:p-10 lg:order-1 lg:col-span-3">
              <p className="mb-8 border-b border-stone-200 pb-5 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
                {tr('Passo', 'Step', 'Étape')} {stepTitle[step][1]} {tr('de', 'of', 'sur')} 3 · <span className="text-stone-900">{stepTitle[step][0]}</span>
              </p>

              {step === 'stay' && (
                <form onSubmit={next('details')} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor={ids.in} className={label}>Check-in</label>
                      <input id={ids.in} type="date" required min={fmt(today)} value={f.checkIn} onChange={(e) => set({ checkIn: e.target.value })} className={input} />
                    </div>
                    <div>
                      <label htmlFor={ids.out} className={label}>Check-out</label>
                      <input id={ids.out} type="date" required min={f.checkIn || fmt(tomorrow)} value={f.checkOut} onChange={(e) => set({ checkOut: e.target.value })} className={input} />
                    </div>
                    <div>
                      <label htmlFor={ids.room} className={label}>{tr('Quarto', 'Room', 'Chambre')}</label>
                      <select id={ids.room} value={f.room} onChange={(e) => { const r = e.target.value as RoomId; set({ room: r, guests: Math.min(f.guests, ROOMS[r].capacity) }); }} className={`${input} bg-white`}>
                        {(Object.keys(ROOMS) as RoomId[]).map((id) => (
                          <option key={id} value={id}>{ROOMS[id].name[lang]} ({ROOMS[id].price}€{tr('/noite', '/night', '/nuit')})</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={ids.guests} className={label}>{tr('Hóspedes', 'Guests', 'Voyageurs')}</label>
                      <select id={ids.guests} value={Math.min(f.guests, maxGuests)} onChange={(e) => set({ guests: Number(e.target.value) })} className={`${input} bg-white`}>
                        {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{guestsLabel(n)}</option>)}
                      </select>
                    </div>
                  </div>
                  <p className="text-xs font-light text-stone-500">{inclNote}. {disclaimer}</p>
                  <button type="submit" className={primary}>{tr('Continuar', 'Continue', 'Continuer')} <ArrowRight className="h-4 w-4" /></button>
                </form>
              )}

              {step === 'details' && (
                <form onSubmit={next('review')} className="space-y-6">
                  <div>
                    <h3 className="text-3xl text-stone-900">{tr('Fale-nos de si', 'Tell Us About Yourself', 'Parlez-nous de vous')}</h3>
                    <p className="mt-1 text-sm font-light text-stone-600">{tr('Apenas alguns dados para podermos ajudá-lo com a estadia.', 'Just a few details so we can assist you with your stay.', 'Quelques informations pour pouvoir vous aider à préparer votre séjour.')}</p>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor={ids.name} className={label}>{tr('Nome completo *', 'Full Name *', 'Nom complet *')}</label>
                      <input id={ids.name} type="text" required autoComplete="name" value={f.name} onChange={(e) => set({ name: e.target.value })} className={input} />
                    </div>
                    <div>
                      <label htmlFor={ids.country} className={label}>{tr('País de residência *', 'Country of Residence *', 'Pays de résidence *')}</label>
                      <input id={ids.country} type="text" required autoComplete="country-name" value={f.country} onChange={(e) => set({ country: e.target.value })} className={input} />
                    </div>
                    <div>
                      <label htmlFor={ids.email} className={label}>{tr('Email *', 'Email Address *', 'Adresse e-mail *')}</label>
                      <input id={ids.email} type="email" required autoComplete="email" value={f.email} onChange={(e) => set({ email: e.target.value })} className={input} />
                    </div>
                    <div>
                      <label htmlFor={ids.phone} className={label}>{tr('Número de WhatsApp *', 'WhatsApp Number *', 'Numéro WhatsApp *')}</label>
                      <input id={ids.phone} type="tel" required autoComplete="tel" placeholder="+351 …" value={f.phone} onChange={(e) => set({ phone: e.target.value })} className={input} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor={ids.notes} className={label}>{tr('Pedidos especiais (opcional)', 'Special Requests (Optional)', 'Demandes particulières (facultatif)')}</label>
                    <textarea id={ids.notes} rows={3} value={f.notes} onChange={(e) => set({ notes: e.target.value })} className={input}
                      placeholder={tr('ex: transfer do aeroporto, hora prevista de chegada…', 'e.g. airport transfer, expected arrival time…', 'ex : transfert aéroport, heure d’arrivée prévue…')} />
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button type="button" onClick={() => setStep('stay')} className={ghost}>{tr('Voltar', 'Back', 'Retour')}</button>
                    <button type="submit" className={primary}>{tr('Continuar', 'Continue', 'Continuer')} <ArrowRight className="h-4 w-4" /></button>
                  </div>
                </form>
              )}

              {step === 'review' && (
                <form onSubmit={send} className="space-y-8">
                  <div>
                    <h3 className="text-3xl text-stone-900">{tr('Reveja a sua estadia', 'Review Your Stay', 'Vérifiez votre séjour')}</h3>
                    <p className="mt-1 text-sm font-light text-stone-600">{tr('Está tudo certo? Confirme os dados antes de enviar o pedido.', 'Everything looks good? Review your details before sending your enquiry.', 'Tout est bon ? Vérifiez vos informations avant d’envoyer votre demande.')}</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between"><h4 className={label + ' !mb-0'}>{tr('Estadia', 'Stay', 'Séjour')}</h4>
                      <button type="button" onClick={() => setStep('stay')} className="text-xs font-semibold uppercase tracking-[0.12em] text-forest hover:underline">{tr('Editar', 'Edit', 'Modifier')}</button></div>
                    <dl className="mt-2 border-t border-stone-200">
                      <Row k="Check-in" v={dateLabel(f.checkIn)} /><Row k="Check-out" v={dateLabel(f.checkOut)} />
                      <Row k={tr('Hóspedes', 'Guests', 'Voyageurs')} v={guestsLabel(f.guests)} /><Row k={tr('Quarto', 'Room', 'Chambre')} v={roomLabel} />
                    </dl>
                  </div>
                  <div>
                    <div className="flex items-center justify-between"><h4 className={label + ' !mb-0'}>{tr('Dados do hóspede', 'Guest Details', 'Coordonnées')}</h4>
                      <button type="button" onClick={() => setStep('details')} className="text-xs font-semibold uppercase tracking-[0.12em] text-forest hover:underline">{tr('Editar', 'Edit', 'Modifier')}</button></div>
                    <dl className="mt-2 border-t border-stone-200">
                      <Row k={tr('Nome', 'Name', 'Nom')} v={f.name} /><Row k="Email" v={f.email} />
                      <Row k="WhatsApp" v={f.phone} /><Row k={tr('País', 'Country', 'Pays')} v={f.country} />
                    </dl>
                  </div>

                  <fieldset>
                    <legend className={label}>{tr('Como quer enviar o pedido?', 'Choose how to send your enquiry', 'Comment envoyer votre demande ?')}</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {([
                        ['whatsapp', 'WhatsApp', tr('Recomendado · envie diretamente à nossa equipa.', 'Recommended · send it directly to our team.', 'Recommandé · envoyez directement à notre équipe.'), MessageCircle],
                        ['email', 'Email', EMAIL_BOOKING_ENABLED ? tr('Envie o pedido por e-mail.', 'Send your enquiry by email instead.', 'Envoyez votre demande par e-mail.') : tr('Indisponível de momento.', 'Not available for now.', 'Indisponible pour le moment.'), Mail],
                      ] as const).map(([id, name, desc, Icon]) => (
                        <label key={id} className={`flex gap-3 border p-4 ${id === 'email' && !EMAIL_BOOKING_ENABLED ? 'cursor-not-allowed border-stone-200 bg-stone-50 opacity-60' : `cursor-pointer ${channel === id ? 'border-forest bg-emerald-50' : 'border-stone-300'}`}`}>
                          <input type="radio" name="channel" checked={channel === id} disabled={id === 'email' && !EMAIL_BOOKING_ENABLED} onChange={() => setChannel(id)} className="mt-1 accent-[#294D3C]" />
                          <span><span className="flex items-center gap-2 font-medium text-stone-900"><Icon className="h-4 w-4" />{name}</span><span className="mt-1 block text-xs font-light text-stone-600">{desc}</span></span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <label className="flex cursor-pointer gap-3 text-xs leading-relaxed text-stone-600">
                    <input type="checkbox" required checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 accent-[#294D3C]" />
                    <span>
                      {tr('Concordo com a ', 'I agree to the ', 'J’accepte la ')}
                      <a href={pagePath('privacy', lang)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-forest">{tr('Política de Privacidade', 'Privacy Policy', 'politique de confidentialité')}</a>
                      {tr(' e compreendo que este é um pedido de reserva, não uma reserva confirmada.', ' and understand that this is a booking enquiry, not a confirmed reservation.', ' et je comprends qu’il s’agit d’une demande de réservation, non d’une réservation confirmée.')}
                    </span>
                  </label>

                  <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" name="website" />
                  {error && (
                    <p role="alert" className="border border-red-300 bg-red-50 p-4 text-sm text-red-800">
                      {tr('Não foi possível enviar o pedido. Tente novamente ou escolha o WhatsApp.', 'We could not send your enquiry. Please try again or choose WhatsApp.', 'Impossible d’envoyer votre demande. Réessayez ou choisissez WhatsApp.')}
                    </p>
                  )}
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button type="button" onClick={() => setStep('details')} className={ghost}>{tr('Voltar', 'Back', 'Retour')}</button>
                    <button type="submit" disabled={!agreed || sending} className={primary}>
                      {sending ? tr('A enviar…', 'Sending…', 'Envoi…') : channel === 'whatsapp' ? tr('Enviar pedido por WhatsApp', 'Send Enquiry via WhatsApp', 'Envoyer par WhatsApp') : tr('Enviar pedido por e-mail', 'Send Enquiry by Email', 'Envoyer par e-mail')}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
