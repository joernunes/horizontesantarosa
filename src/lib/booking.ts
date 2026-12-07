import {SERVICES, type ServiceId} from '../data/services';
import {ROOMS, getRoomById} from '../data/accommodation/rooms';
import {buildBookingMessage, buildEnquiryMessage, buildGeneralMessage, buildWhatsAppUrl, getWhatsAppNumber} from '../config/booking';
import type {Dictionary} from '../locales/en';

export interface BookingForm {
  room: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  services: ServiceId[];
  name: string;
  country: string;
}

export const emptyForm = (room = ''): BookingForm => ({room, checkIn: '', checkOut: '', guests: '1', services: [], name: '', country: ''});

export type FormErrors = Partial<Record<'room' | 'checkIn' | 'checkOut' | 'guests' | 'name' | 'country', string>>;

export const todayISO = () => {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

/** Validação localizada. Datas em ISO (YYYY-MM-DD), por isso a comparação de texto é segura. */
export function validate(f: BookingForm, t: Dictionary, today = todayISO()): FormErrors {
  const e: FormErrors = {};
  const m = t.booking.errors;
  if (!f.room || !getRoomById(f.room)) e.room = m.room;
  if (!f.checkIn) e.checkIn = m.checkIn;
  else if (f.checkIn < today) e.checkIn = m.checkInPast;
  if (!f.checkOut) e.checkOut = m.checkOut;
  else if (f.checkIn && f.checkOut <= f.checkIn) e.checkOut = m.checkOutAfter;
  if (!/^[1-9]\d*$/.test(f.guests.trim())) e.guests = m.guests;
  if (!f.name.trim()) e.name = m.name;
  if (!f.country.trim()) e.country = m.country;
  return e;
}

export const roomOptions = () => ROOMS.map((r) => r.id);
export const serviceOptions = () => SERVICES.map((s) => s.id);

/** Texto da mensagem de WhatsApp para o estado atual do formulário (nomes localizados). */
export function messageFor(f: Partial<BookingForm>, t: Dictionary): string {
  return buildBookingMessage(t.booking.message, {
    name: f.name?.trim(),
    country: f.country?.trim(),
    room: f.room ? t.rooms[f.room as keyof Dictionary['rooms']]?.name : '',
    checkIn: f.checkIn,
    checkOut: f.checkOut,
    guests: f.guests?.trim(),
    services: f.services?.filter((s) => !(getRoomById(f.room ?? '')?.includedServices.value ?? []).includes(s)).map((s) => t.services[s].name),
  });
}

/** URL de um pedido de informação contextual, ou null se o número oficial não estiver configurado. */
export function enquiryUrlFor(topic: string, t: Dictionary): string | null {
  const number = getWhatsAppNumber();
  return number ? buildWhatsAppUrl(number, buildEnquiryMessage(t.enquiry, topic)) : null;
}

/** URL de contacto geral (botão sem formulário): mensagem curta, sem campos vazios. */
export function generalUrlFor(t: Dictionary): string | null {
  const number = getWhatsAppNumber();
  return number ? buildWhatsAppUrl(number, buildGeneralMessage(t.enquiry)) : null;
}

/** URL do WhatsApp ou null se o número oficial não estiver configurado. */
export function whatsAppUrlFor(f: Partial<BookingForm>, t: Dictionary): string | null {
  const number = getWhatsAppNumber();
  return number ? buildWhatsAppUrl(number, messageFor(f, t)) : null;
}
