import {SHOW_PLACEHOLDERS} from '../config/brand';
import {useI18n} from '../lib/i18n';

/**
 * Slot de conteúdo editável. Com texto: mostra-o. Vazio: mostra um marcador interno no formato
 * [ETIQUETA A FORNECER] (nunca um facto, nunca uma opinião ou testemunho). Para preencher, basta preencher o
 * campo no dicionário/dados: a arquitetura não muda. Com SHOW_PLACEHOLDERS = false os slots vazios desaparecem.
 */
export function ContentSlot({value, label, className = '', compact = false}: {value?: string | null; label?: string; className?: string; compact?: boolean}) {
  const {t} = useI18n();
  if (value && value.trim()) return <p className={className}>{value}</p>;
  if (!SHOW_PLACEHOLDERS) return null;
  return (
    <div
      role="note"
      data-placeholder="content"
      className={`border border-dashed border-sand bg-white/60 font-medium uppercase tracking-wide text-muted ${compact ? 'px-3 py-2 text-[11px]' : 'px-4 py-5 text-xs'} ${className}`}
    >
      [{label ?? t.common.placeholder.contentPending}]
    </div>
  );
}
