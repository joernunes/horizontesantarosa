import { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Logo from './Logo';
import LanguageDropdown from './LanguageDropdown';
import MobileMenu from './MobileMenu';
import { currentPage, homePath, pagePath } from '../lib/pages';

export default function Navbar() {
  const [scrolled, setIsScrolled] = useState(false);
  const page = currentPage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, t, tr } = useLanguage();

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
        isScrolled ? 'bg-stone-50/95 backdrop-blur-sm py-2.5' : 'bg-transparent py-4'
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

            <LanguageDropdown light={!isScrolled} />

            <a
              href={`${pagePath('plan', lang)}#reservar`}
              className={`px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                isScrolled
                  ? 'bg-forest text-white hover:bg-emerald-900'
                  : 'bg-white text-forest hover:bg-stone-100'
              }`}
            >
              {tr('Reservar agora', 'Book now', 'Réserver maintenant')}
            </a>
          </div>

          {/* Mobile Right Bar: Hamburger (o idioma fica dentro do menu) */}
          <div className="lg:hidden flex items-center gap-3">
            {/* Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              className={`p-1.5 ${isScrolled ? 'text-stone-800' : 'text-white'}`}
              aria-label={tr('Abrir menu', 'Open menu', 'Ouvrir le menu')}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

        </div>
      </div>

      <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </nav>
  );
}
