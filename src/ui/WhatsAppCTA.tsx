import {MessageCircle} from 'lucide-react';
import {useI18n} from '../lib/i18n';
import {enquiryUrlFor, generalUrlFor} from '../lib/booking';
import type {RoomId} from '../data/accommodation/rooms';

export type CtaVariant = 'header' | 'room' | 'sticky' | 'final' | 'floating' | 'inline';

const styles: Record<CtaVariant, string> = {
  header: 'btn btn-primary !min-h-11 !px-4 !text-xs',
  room: 'btn btn-secondary w-full',
  sticky: 'btn btn-primary w-full',
  final: 'btn btn-light',
  floating: 'btn btn-primary !rounded-full !px-5 shadow-lg',
  inline: 'btn btn-primary',
};

/**
 * Único componente de CTA de WhatsApp (cabeçalho, quarto, fixo em mobile, final, flutuante, contextual).
 * Usa SEMPRE a configuração central (config/booking). Sem número configurado fica desativado
 * e mostra o estado de desenvolvimento, nunca abre ligações externas.
 *  - roomId: mensagem de pré-reserva com o quarto;
 *  - topic:  pedido de informação contextual (serviço, experiência, chegada…).
 */
export function WhatsAppCTA({variant, roomId, topic, label, className = ''}: {variant: CtaVariant; roomId?: RoomId; topic?: string; label?: string; className?: string}) {
  const {t} = useI18n();
  // Sem formulário preenchido, o botão abre uma mensagem curta (geral, do quarto ou do tema), nunca um modelo com campos vazios.
  const subject = topic ?? (roomId ? t.rooms[roomId].name : null);
  const url = subject ? enquiryUrlFor(subject, t) : generalUrlFor(t);
  const text = label ?? (variant === 'floating' || variant === 'header' ? t.common.cta.enquireShort : t.common.cta.enquire);
  const content = (
    <>
      <MessageCircle size={18} aria-hidden="true" />
      <span>{text}</span>
    </>
  );
  const showNote = !url && variant !== 'header' && variant !== 'floating';

  return (
    <div className={variant === 'sticky' || variant === 'room' ? 'w-full' : ''}>
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer" className={`${styles[variant]} ${className}`} data-cta={variant}>
          {content}
          <span className="sr-only"> ({t.common.whatsapp.opensNewTab})</span>
        </a>
      ) : (
        <button type="button" disabled title={t.common.whatsapp.notConfigured} className={`${styles[variant]} ${className}`} data-cta={variant} data-disabled="no-number">
          {content}
          <span className="sr-only"> ({t.common.whatsapp.notConfigured})</span>
        </button>
      )}
      {showNote ? (
        <p className={`mt-1.5 text-[11px] leading-snug ${variant === 'final' ? 'text-sand' : 'text-muted'}`} data-dev-note="whatsapp">
          {t.common.whatsapp.notConfigured}
        </p>
      ) : null}
    </div>
  );
}
