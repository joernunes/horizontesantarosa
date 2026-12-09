import type { ReactNode } from 'react';

/** Pequeno título tipográfico com linha fina, usado no topo das secções. */
export default function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] ${light ? 'text-white/80' : 'text-forest'}`}>
      <span className={`h-px w-8 ${light ? 'bg-white/60' : 'bg-forest/40'}`} />
      {children}
    </p>
  );
}
