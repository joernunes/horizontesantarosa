import { useState, type FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ROOMS, WHATSAPP_NUMBER, type RoomId } from '../config';

/** Barra fixa de pedido (desktop: quarto, datas, hóspedes; telemóvel: só o botão). Abre o WhatsApp. */
export default function BookingBar() {
  const { lang, tr } = useLanguage();
  const ids = Object.keys(ROOMS) as RoomId[];
  const [room, setRoom] = useState<RoomId>(ids[0]);
  const [inDate, setIn] = useState('');
  const [outDate, setOut] = useState('');
  const [guests, setGuests] = useState(2);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const hasDates = inDate && outDate && outDate > inDate;
    const lines = [
      tr('Olá! Gostaria de pedir disponibilidade.', 'Hello! I would like to request availability.', 'Bonjour ! J’aimerais demander la disponibilité.'),
      `${tr('Quarto', 'Room', 'Chambre')}: ${ROOMS[room].name[lang]}`,
      ...(hasDates ? [`${tr('Datas', 'Dates', 'Dates')}: ${inDate} → ${outDate}`] : []),
      `${tr('Hóspedes', 'Guests', 'Personnes')}: ${guests}`,
    ];
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  };

  const field = 'w-full border-b border-white/50 bg-transparent py-2 text-sm text-white outline-none focus:border-white [color-scheme:dark] placeholder:text-white/70';

  return (
    <form onSubmit={submit} className="fixed inset-x-0 bottom-0 z-40 bg-forest px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 text-white shadow-[0_-1px_0_rgba(255,255,255,0.1)]">
      <div className="mx-auto flex max-w-6xl items-end gap-6">
        <label className="hidden flex-1 md:block">
          <span className="sr-only">{tr('Quarto', 'Room', 'Chambre')}</span>
          <select value={room} onChange={(e) => setRoom(e.target.value as RoomId)} className={field}>
            {ids.map((id) => <option key={id} value={id} className="text-stone-900">{ROOMS[id].name[lang]}</option>)}
          </select>
        </label>
        <label className="hidden md:block">
          <span className="sr-only">Check-in</span>
          <input type="date" value={inDate} onChange={(e) => setIn(e.target.value)} className={field} />
        </label>
        <label className="hidden md:block">
          <span className="sr-only">Check-out</span>
          <input type="date" value={outDate} min={inDate} onChange={(e) => setOut(e.target.value)} className={field} />
        </label>
        <label className="hidden md:block">
          <span className="sr-only">{tr('Hóspedes', 'Guests', 'Personnes')}</span>
          <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={field}>
            {[1, 2, 3, 4].map((n) => <option key={n} value={n} className="text-stone-900">{n} {tr('hóspede(s)', 'guest(s)', 'personne(s)')}</option>)}
          </select>
        </label>
        <button type="submit" className="w-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-stone-100 md:w-auto md:whitespace-nowrap">
          {tr('Pedir disponibilidade', 'Request availability', 'Demander la disponibilité')}
        </button>
      </div>
    </form>
  );
}
