import { useEffect, useRef, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { homePath, pagePath } from '../lib/pages';
import { WHATSAPP_NUMBER } from '../config';
import Logo from './Logo';
import LanguageDropdown from './LanguageDropdown';

/** Menu em ecrã inteiro: barra superior (fechar · logótipo), botão de reserva, ligações principais,
 *  ligações secundárias e seletor de idioma em dropdown. */
export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang, tr } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    const onResize = () => { if (window.innerWidth >= 1024) onClose(); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open, onClose]);

  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  const rise = (i: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.55, delay: reduce ? 0 : 0.2 + i * 0.07, ease },
  });

  // Ligação para uma secção da página atual: fecha o menu e só depois faz scroll até à secção
  // (com o menu aberto o body está bloqueado e o scroll nativo para a âncora falha).
  const go = (href: string) => (e: MouseEvent) => {
    const [path, hash] = href.split('#');
    if (!hash || path !== window.location.pathname) { onClose(); return; }
    e.preventDefault();
    onClose();
    window.history.replaceState(null, '', href);
    window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  const main = [
    { name: tr('A Casa', 'The Guest House', 'La maison'), href: pagePath('about', lang) },
    { name: tr('Alojamento', 'Accommodation', 'Hébergement'), href: pagePath('accommodation', lang) },
    { name: tr('Descobrir o Príncipe', 'Discover Príncipe', 'Découvrir Príncipe'), href: pagePath('discover', lang) },
    { name: tr('Planear a Estadia', 'Plan Your Stay', 'Planifier votre séjour'), href: pagePath('plan', lang) },
  ];
  const secondary = [
    { name: tr('Perguntas frequentes', 'FAQ', 'Questions fréquentes'), href: `${pagePath('plan', lang)}#faq` },
    { name: tr('Localização', 'Location', 'Localisation'), href: `${pagePath('plan', lang)}#localizacao` },
    { name: tr('Contactar por WhatsApp', 'Contact on WhatsApp', 'Nous écrire sur WhatsApp'), href: `https://wa.me/${WHATSAPP_NUMBER}`, external: true },
  ];

  return createPortal(
    <AnimatePresence>
      {open && (
    <motion.div id="mobile-menu" role="dialog" aria-modal="true" aria-label={tr('Menu', 'Menu', 'Menu')}
      initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.6 }}
      animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
      exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.6 }}
      transition={{ duration: reduce ? 0 : 0.5, ease }}
      className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-white text-stone-900 lg:hidden">
      {/* Barra superior */}
      <motion.div {...rise(-1)} className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-stone-200 px-5 py-4">
        <button ref={closeRef} type="button" onClick={onClose} aria-label={tr('Fechar menu', 'Close menu', 'Fermer le menu')}
          className="flex h-10 w-10 items-center justify-center border border-stone-300 text-stone-800 transition-colors hover:bg-stone-100">
          <X className="h-5 w-5" />
        </button>
        <a href={homePath(lang)} onClick={onClose} aria-label="Horizonte Santa Rosa">
          <Logo size="md" variant="image" theme="light" />
        </a>
        <span />
      </motion.div>

      <div className="flex flex-1 flex-col px-5 pb-8 pt-6">
        <motion.a {...rise(0)} href={`${pagePath('plan', lang)}#reservar`} onClick={go(`${pagePath('plan', lang)}#reservar`)}
          className="block bg-forest px-4 py-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-emerald-900">
          {tr('Reservar agora', 'Book now', 'Réserver maintenant')}
        </motion.a>

        <nav aria-label={tr('Principal', 'Main', 'Principal')} className="mt-8">
          <ul className="border-t border-stone-200">
            {main.map((l, i) => (
              <motion.li key={l.href} {...rise(1 + i)} className="border-b border-stone-200">
                <a href={l.href} onClick={onClose} className="group flex items-center justify-between gap-4 py-5">
                  <span className="font-serif text-3xl text-stone-900 sm:text-4xl">{l.name}</span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-forest transition-transform group-hover:translate-x-1" />
                </a>
              </motion.li>
            ))}
          </ul>
        </nav>

        <motion.ul {...rise(5)} className="mt-8 space-y-4">
          {secondary.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={l.external ? onClose : go(l.href)} {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-600 transition-colors hover:text-forest">
                {l.name}
              </a>
            </li>
          ))}
        </motion.ul>

        <motion.div {...rise(6)} className="mt-auto pt-10">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500">{tr('Idioma', 'Language', 'Langue')}</p>
          <LanguageDropdown variant="menu" />
        </motion.div>
      </div>
    </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
