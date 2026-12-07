import {ChevronDown} from 'lucide-react';
import type {ReactNode} from 'react';

/** Item de acordeão acessível: botão com aria-expanded/aria-controls e painel com role="region". */
export function AccordionItem({id, title, open, onToggle, children}: {id: string; title: string; open: boolean; onToggle: () => void; children: ReactNode}) {
  const panelId = `${id}-panel`;
  const buttonId = `${id}-button`;
  return (
    <div className="border-b border-sand" data-faq-item={id}>
      <h3 className="!font-sans !text-base">
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left font-serif text-2xl text-forest"
        >
          <span>{title}</span>
          <ChevronDown size={22} aria-hidden="true" className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open} className="pb-5">
        {children}
      </div>
    </div>
  );
}
