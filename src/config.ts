/**
 * Dados do negócio num único sítio.
 * ⚠️ ANTES DE PUBLICAR: confirmar com o cliente todos os valores marcados com TODO.
 */

// WhatsApp da guest house (botões de reserva, formulário e rodapé). Só dígitos, com indicativo.
export const WHATSAPP_NUMBER = '212669668001';
export const PHONE_DISPLAY = '+212 669 668 001';

// Web3Forms: envia o pedido por e-mail sem depender do programa de correio do visitante.
// A chave de acesso é pública (obtém-se em web3forms.com com o e-mail que vai receber os pedidos).
// Pode ser definida aqui ou na variável de ambiente VITE_WEB3FORMS_KEY. Vazia = usa o mailto: antigo.
export const WEB3FORMS_KEY: string = ((import.meta as unknown as { env?: Record<string, string> }).env?.VITE_WEB3FORMS_KEY) || '';
// Envio do pedido por e-mail. false = a opção aparece desativada no formulário (só WhatsApp).
export const EMAIL_BOOKING_ENABLED = false;
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

// Email provisório da guest house (trocar por reservas@horizontesantarosa.com quando a caixa existir).
export const EMAIL = 'nicolastravelagency@gmail.com';

// TODO: morada real
export const ADDRESS_LINES = ['Estrada de Santa Rosa', 'Quinta do Horizonte, Santa Rosa', 'Ilha do Príncipe, São Tomé e Príncipe'];

// Localização enviada pelo cliente (link do Google Maps). Se ficarem vazios, o site esconde o mapa.
export const COORDS = { lat: 1.6376191 as number | null, lng: 7.4299609 as number | null };
export const COORDS_DISPLAY = `1°38'15.4"N 7°25'48.0"E`;
export const MAPS_LINK = 'https://www.google.com/maps/place/Santa+Rosa/@1.6377188,7.4308567,156m/data=!3m1!1e3!4m6!3m5!1s0x1070ed0f122832fd:0xf81757ed66bc016b!8m2!3d1.6376191!4d7.4299609!16s%2Fg%2F11zymjyw47';
export const MAPS_EMBED = 'https://maps.google.com/maps?q=1.6376191,7.4299609&z=15&output=embed';

// Preços finais (€ por noite) confirmados pelo cliente. Única fonte de verdade.
// TODO: confirmar capacidade (nº de hóspedes) de cada opção.
export type Amenity = 'wifi' | 'hotWater' | 'breakfast' | 'transfer' | 'medical';
export const ROOMS = {
  standard: {
    price: 50, capacity: 2,
    name: { pt: 'Quarto Standard', en: 'Standard Room', fr: 'Chambre Standard' },
    amenities: ['wifi', 'hotWater', 'breakfast'] as Amenity[],
  },
  transfer: {
    price: 60, capacity: 2,
    name: { pt: 'Quarto Standard + Transfer', en: 'Standard Room + Transfer', fr: 'Chambre Standard + Transfert' },
    amenities: ['wifi', 'hotWater', 'breakfast', 'transfer'] as Amenity[],
  },
  large: {
    price: 70, capacity: 4,
    name: { pt: 'Quarto Superior', en: 'Superior Room', fr: 'Chambre Supérieure' },
    amenities: ['wifi', 'hotWater', 'breakfast', 'transfer'] as Amenity[],
  },
  premium: {
    price: 80, capacity: 4,
    name: { pt: 'Quarto Superior + Assistência Médica', en: 'Superior Room + Medical Assistance', fr: 'Chambre Supérieure + Assistance médicale' },
    amenities: ['wifi', 'hotWater', 'breakfast', 'transfer', 'medical'] as Amenity[],
  },
};
export type RoomId = keyof typeof ROOMS;

// TODO: contacto real da Nicolas Travel Agency (confirmar que autorizou aparecer no site)
export const NICOLAS_PHONE = '351912345680';
