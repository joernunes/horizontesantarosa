/** Configuração da marca. Única fonte para identidade e contactos. */
export const BRAND = {
  name: 'Horizonte Santa Rosa',
  /** Posicionamento e conceito de marca (fornecidos pelo cliente). */
  positioning: 'Authentic Island Hospitality',
  concept: 'Discover the island. Feel at home.',
  destination: 'Príncipe Island, São Tomé and Príncipe',
};

/** Mostrar slots por preencher (editoriais e neutros). Nunca apresentam factos. */
export const SHOW_PLACEHOLDERS = true;

/**
 * Contactos públicos. VAZIO ATÉ CONFIRMAÇÃO: o rodapé só mostra o que estiver preenchido.
 * TODO: e-mail, telefone e morada oficiais.
 */
export const CONTACT = {
  email: '',
  phone: '',
  addressLines: [] as string[],
};

/**
 * Referências recebidas na conversa inicial do projeto, NÃO verificadas e NÃO usadas pela interface.
 * Guardadas aqui só para não se perderem. Ver WHATSAPP_NUMBER em ./booking.
 */
export const UNVERIFIED_REFERENCE = {
  phones: ['+239 990 7230', '+212 669 668 001'],
  email: 'nicolastravelagency@gmail.com',
};
