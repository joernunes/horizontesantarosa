import {useI18n} from '../lib/i18n';

const tone = {
  confirmed: 'bg-forest text-white',
  pending: 'border border-earth text-earth',
  unavailable: 'bg-sand text-muted',
} as const;

/** Selo de estado de verificação. "pending" nunca se apresenta como disponível. */
export function StatusBadge({status}: {status: 'confirmed' | 'pending' | 'unavailable'}) {
  const {t} = useI18n();
  return (
    <span data-status={status} className={`inline-block px-2 py-1 text-[11px] font-semibold uppercase tracking-wider ${tone[status]}`}>
      {t.status[status]}
    </span>
  );
}
