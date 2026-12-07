/**
 * Número oficial de WhatsApp da guest house: só dígitos, com indicativo (ex.: '2390000000').
 * NUNCA inventar. Enquanto estiver vazio, todas as ações externas ficam desativadas.
 */
export const WHATSAPP_NUMBER = '212669668001'; // +212 669 668 001, indicado pelo cliente

const TEST_KEY = 'hsr_test_whatsapp';

const validNumber = (n: string) => /^\d{8,15}$/.test(n);

/** Número efetivo. Em desenvolvimento local aceita-se um número de TESTE em localStorage (nunca em produção). */
export function getWhatsAppNumber(): string {
  if (validNumber(WHATSAPP_NUMBER)) return WHATSAPP_NUMBER;
  if (import.meta.env.DEV) {
    try {
      const t = localStorage.getItem(TEST_KEY)?.replace(/\D/g, '') ?? '';
      if (validNumber(t)) return t;
    } catch {
      /* sem localStorage */
    }
  }
  return '';
}

export const isWhatsAppConfigured = () => getWhatsAppNumber() !== '';

export function buildWhatsAppUrl(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export interface EnquiryLabels {
  greeting: string;
  general: string;
  about: string;
  thanks: string;
}

/** Mensagem curta para quem só clicou no botão (sem formulário): nunca leva campos em branco. */
export function buildGeneralMessage(l: EnquiryLabels): string {
  return [l.greeting, l.general, '', l.thanks].join('\n');
}

/** Pedido de informação contextual (serviço, experiência, chegada…), sem dados de reserva. */
export function buildEnquiryMessage(l: EnquiryLabels, topic: string): string {
  return [l.greeting, `${l.about}: ${topic}`, '', l.thanks].join('\n');
}

export interface BookingMessageLabels {
  greeting: string;
  intro: string;
  name: string;
  country: string;
  room: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  services: string;
  none: string;
  closing: string;
  thanks: string;
}

export interface BookingMessageData {
  name?: string;
  country?: string;
  room?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  services?: string[];
}

/** Mensagem localizada. Campos por preencher ficam em branco, como no modelo. */
export function buildBookingMessage(l: BookingMessageLabels, d: BookingMessageData = {}): string {
  const services = d.services && d.services.length ? d.services.join(', ') : l.none;
  return [
    l.greeting,
    l.intro,
    '',
    `${l.name}: ${d.name ?? ''}`,
    `${l.country}: ${d.country ?? ''}`,
    `${l.room}: ${d.room ?? ''}`,
    `${l.checkIn}: ${d.checkIn ?? ''}`,
    `${l.checkOut}: ${d.checkOut ?? ''}`,
    `${l.guests}: ${d.guests ?? ''}`,
    `${l.services}: ${services}`,
    '',
    l.closing,
    l.thanks,
  ].join('\n');
}
