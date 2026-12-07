/**
 * Catálogo da página de serviços. A DISPONIBILIDADE É CONTROLADA AQUI.
 * - confirmed:   confirmado pela propriedade → visível para visitantes.
 * - pending:     por verificar → só visível em desenvolvimento, com selo "por verificar".
 * - unavailable: não disponível → só visível em desenvolvimento.
 * Nunca mostrar um serviço como disponível enquanto o estado for desconhecido.
 * Texto (descrição, condições) em locales/<lang>/content.ts → content.servicesPage.items[id].
 */
export type ServiceStatus = 'confirmed' | 'pending' | 'unavailable';
export type ServiceSectionId = 'amenities' | 'breakfast' | 'transfers' | 'assistance' | 'additional' | 'practical';
export type ServiceIcon = 'bed' | 'coffee' | 'plane' | 'care' | 'plus' | 'info';

export interface ServiceItem {
  id: ServiceSectionId;
  icon: ServiceIcon;
  status: ServiceStatus;
  /** Preço opcional. null = sem preço indicado (não mostrar). */
  price: {amount: number; currency: 'EUR'; unit: 'night' | 'person' | 'trip' | 'stay'} | null;
}

export const SERVICE_ITEMS: ServiceItem[] = [
  {id: 'amenities', icon: 'bed', status: 'pending', price: null},
  {id: 'breakfast', icon: 'coffee', status: 'pending', price: null},
  {id: 'transfers', icon: 'plane', status: 'pending', price: null},
  {id: 'assistance', icon: 'care', status: 'pending', price: null},
  {id: 'additional', icon: 'plus', status: 'pending', price: null},
  {id: 'practical', icon: 'info', status: 'pending', price: null},
];
