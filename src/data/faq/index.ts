/**
 * Estrutura do FAQ. As PERGUNTAS são texto de interface (locales/<lang>/index.ts → faq.questions).
 * As RESPOSTAS são factos da propriedade (locales/<lang>/content.ts → content.faq.answers) e ficam
 * PENDENTES (vazias) até a propriedade as confirmar.
 */
export type FaqCategory = 'reservations' | 'accommodation' | 'arrival' | 'services' | 'payments' | 'policies';

export interface FaqItem {
  id: string;
  category: FaqCategory;
}

export const FAQ_CATEGORIES: FaqCategory[] = ['reservations', 'accommodation', 'arrival', 'services', 'payments', 'policies'];

export const FAQ_ITEMS: FaqItem[] = [
  {id: 'howBook', category: 'reservations'},
  {id: 'howConfirmed', category: 'reservations'},
  {id: 'modifyEnquiry', category: 'reservations'},
  {id: 'whatIncluded', category: 'accommodation'},
  {id: 'facilities', category: 'accommodation'},
  {id: 'roomOptions', category: 'accommodation'},
  {id: 'howReach', category: 'arrival'},
  {id: 'airportTransfer', category: 'arrival'},
  {id: 'breakfast', category: 'services'},
  {id: 'wifi', category: 'services'},
  {id: 'assistance', category: 'services'},
  {id: 'paymentMethods', category: 'payments'},
  {id: 'paymentConditions', category: 'payments'},
  {id: 'cancellation', category: 'policies'},
  {id: 'checkInOut', category: 'policies'},
];
