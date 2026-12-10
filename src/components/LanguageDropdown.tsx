import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { useLanguage, LANGUAGES, LANGUAGE_LABELS } from '../context/LanguageContext';

/** Seletor de idioma em dropdown. `light` = sobre fundo transparente (texto branco). */
export default function LanguageDropdown({ light = false, variant = 'header' }: { light?: boolean; variant?: 'header' | 'menu' }) {
  const menu = variant === 'menu';
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={LANGUAGE_LABELS[lang]}
        className={menu
          ? 'flex w-full items-center justify-between border border-stone-300 px-4 py-3.5 text-left text-sm text-stone-900 transition-colors hover:border-forest'
          : `flex items-center gap-1.5 border-b py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
              light ? 'border-white/60 text-white hover:border-white' : 'border-stone-300 text-stone-800 hover:border-forest hover:text-forest'
            }`}
      >
        {menu ? LANGUAGE_LABELS[lang] : lang.toUpperCase()}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <ul role="listbox" aria-label="Language" className={`absolute z-50 border border-stone-200 bg-white py-1 ${menu ? 'inset-x-0 bottom-full mb-2' : 'right-0 top-full mt-2 min-w-[10rem]'}`}>
          {LANGUAGES.map((code) => (
            <li key={code} role="option" aria-selected={code === lang}>
              <button
                type="button"
                onClick={() => { setOpen(false); if (code !== lang) setLang(code); }}
                className={`flex w-full items-center justify-between gap-6 px-4 py-2.5 text-left text-sm transition-colors hover:bg-stone-50 ${
                  code === lang ? 'font-semibold text-forest' : 'text-stone-700'
                }`}
              >
                <span>{LANGUAGE_LABELS[code]}</span>
                {code === lang ? <Check className="h-3.5 w-3.5" /> : <span className="text-[11px] uppercase tracking-[0.14em] text-stone-400">{code}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
