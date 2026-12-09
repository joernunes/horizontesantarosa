import { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage, LANGUAGES, LANGUAGE_LABELS } from '../context/LanguageContext';
import Logo from './Logo';
import { currentPage, homePath, pagePath } from '../lib/pages';

export default function Navbar() {
  const [scrolled, setIsScrolled] = useState(false);
  const page = currentPage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang, t, tr } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isScrolled = scrolled || page === 'accommodation' || page === 'discover' || page === 'plan';
  const home = page !== 'home' ? homePath(lang) : '';
  const navLinks = [
    { name: tr('A Casa', 'The Guest House', 'La maison'), href: pagePath('about', lang) },
    { name: t('nav.accommodation'), href: pagePath('accommodation', lang) },
    { name: tr('Descobrir o Príncipe', 'Discover Príncipe', 'Découvrir Príncipe'), href: pagePath('discover', lang) },
    { name: tr('Planear a Estadia', 'Plan Your Stay', 'Planifier votre séjour'), href: pagePath('plan', lang) },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-stone-50/95 backdrop-blur-sm shadow-sm py-2.5' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Brand Logo */}
          <a href={home || '#'} className="flex items-center gap-2 group">
            <Logo
              size="md"
              variant="image"
              theme={isScrolled ? 'light' : 'dark'}
              className="transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isScrolled ? 'text-stone-600 hover:text-emerald-800' : 'text-stone-200 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}

            {/* Language Selector Pill */}
            <div className={`flex items-center rounded-full p-1 border text-xs font-semibold transition-colors ${
              isScrolled 
                ? 'bg-stone-200/70 border-stone-300 text-stone-700' 
                : 'bg-black/30 border-white/20 text-white backdrop-blur-sm'
            }`}>
              {LANGUAGES.map((code) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  className={`px-2.5 py-1 rounded-full transition-all ${
                    lang === code
                      ? 'bg-white text-emerald-900 shadow-sm font-bold'
                      : 'hover:text-emerald-400 opacity-80 hover:opacity-100'
                  }`}
                  title={LANGUAGE_LABELS[code]}
                  aria-label={LANGUAGE_LABELS[code]}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <a
              href={`${pagePath('plan', lang)}#reservar`}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm ${
                isScrolled
                  ? 'bg-emerald-800 text-white hover:bg-emerald-900'
                  : 'bg-white text-emerald-950 hover:bg-stone-100'
              }`}
            >
              {tr('Contactar', 'Enquire', 'Nous écrire')}
            </a>
          </div>

          {/* Mobile Right Bar: Language Switcher + Hamburger */}
          <div className="lg:hidden flex items-center gap-3">
            {/* Mobile Lang Switcher */}
            <div className={`flex items-center rounded-full p-0.5 border text-[11px] font-bold ${
              isScrolled ? 'bg-stone-100 border-stone-300 text-stone-800' : 'bg-black/40 border-white/30 text-white'
            }`}>
              {LANGUAGES.map((code) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  aria-label={LANGUAGE_LABELS[code]}
                  className={`px-2 py-1 rounded-full ${lang === code ? 'bg-white text-emerald-900' : 'opacity-80'}`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-1.5 rounded-lg ${isScrolled ? 'text-stone-800' : 'text-white'}`}
              aria-label={tr('Abrir menu', 'Open menu', 'Ouvrir le menu')}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-stone-200 shadow-xl lg:hidden"
          >
            <div className="flex flex-col px-6 py-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-stone-800 font-medium text-base py-1 hover:text-emerald-800 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              
              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xs text-stone-500 font-medium">Idioma / Language:</span>
                <div className="flex gap-2">
                  {LANGUAGES.map((code) => (
                    <button
                      key={code}
                      onClick={() => setLang(code)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        lang === code ? 'bg-emerald-800 text-white' : 'bg-stone-100 text-stone-700'
                      }`}
                    >
                      {LANGUAGE_LABELS[code]}
                    </button>
                  ))}
                </div>
              </div>

              <a
                href={`${pagePath('plan', lang)}#reservar`}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 px-4 py-3.5 bg-emerald-800 text-white text-center rounded-xl font-semibold shadow-sm"
              >
                {tr('Planear a Estadia', 'Plan Your Stay', 'Planifier votre séjour')}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
