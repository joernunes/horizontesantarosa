import {SHOW_PLACEHOLDERS} from '../config/brand';

/**
 * Regra de visibilidade para a interface virada ao visitante:
 *  - "confirmed" é sempre visível;
 *  - qualquer outro estado (por verificar / não disponível) só é visível na versão de desenvolvimento
 *    (SHOW_PLACEHOLDERS = true), sempre com um selo. Com SHOW_PLACEHOLDERS = false desaparece.
 */
export const isVisible = (status: string) => status === 'confirmed' || SHOW_PLACEHOLDERS;
