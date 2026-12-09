import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Logo from './Logo';
import LegalModal, { type LegalDoc } from './LegalModal';
import { pagePath } from '../lib/pages';
import { EMAIL, PHONE_DISPLAY, PHONE_DISPLAY_2, WHATSAPP_NUMBER, WHATSAPP_NUMBER_2, ADDRESS_LINES } from '../config';

export default function Footer() {
  const { lang, t, tr } = useLanguage();
  const [legal, setLegal] = useState<LegalDoc | null>(null);

  return (
    <footer id="contacto" className="bg-stone-950 text-stone-300 py-16 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-stone-800 pb-12">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="mb-6">
              <Logo size="lg" variant="image" theme="dark" />
            </div>
            <p className="text-sm text-stone-400 font-light leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 tracking-wide uppercase text-xs">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-3 text-sm">
              <li><a href={pagePath('about', lang)} className="hover:text-white transition-colors">{t('nav.about')}</a></li>
              <li><a href={pagePath('accommodation', lang)} className="hover:text-white transition-colors">{t('nav.accommodation')}</a></li>
              <li><a href={pagePath('discover', lang) + '#servicos'} className="hover:text-white transition-colors">{t('nav.services')}</a></li>
              <li><a href={pagePath('plan', lang)} className="hover:text-white transition-colors">{t('nav.gallery')}</a></li>
              <li><a href={pagePath('plan', lang) + '#localizacao'} className="hover:text-white transition-colors">{t('nav.location')}</a></li>
              <li><a href={pagePath('plan', lang) + '#faq'} className="hover:text-white transition-colors">{t('nav.faq')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 tracking-wide uppercase text-xs">
              {t('footer.experiences')}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={pagePath('discover', lang) + '#servicos'} className="hover:text-white transition-colors flex items-center gap-1.5 font-medium text-emerald-400">
                  <span>Nicolas Travel Agency</span>
                  <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                    {tr('Parceiro', 'Partner', 'Partenaire')}
                  </span>
                </a>
              </li>
              <li><a href={pagePath('discover', lang) + '#servicos'} className="hover:text-white transition-colors">{t('services.gastronomy.title')}</a></li>
              <li><a href={pagePath('discover', lang) + '#servicos'} className="hover:text-white transition-colors">{t('services.mobility.title')}</a></li>
              <li><a href={pagePath('discover', lang) + '#servicos'} className="hover:text-white transition-colors">{t('services.health.title')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 tracking-wide uppercase text-xs">
              {t('footer.contact')}
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" />
                <span>{ADDRESS_LINES.map((l, i) => (<span key={l}>{i > 0 && <br />}{l}</span>))}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0 text-emerald-500" />
                <a href={`tel:+${WHATSAPP_NUMBER}`} className="hover:text-white transition-colors">
                  {PHONE_DISPLAY} (WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0 text-emerald-500" />
                <a href={`tel:+${WHATSAPP_NUMBER_2}`} className="hover:text-white transition-colors">
                  {PHONE_DISPLAY_2} (WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 shrink-0 text-emerald-500" />
                <a href={`mailto:${EMAIL}`} className="hover:text-white transition-colors">
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-500">
          <p>&copy; {new Date().getFullYear()} Horizonte Santa Rosa Guest House. {t('footer.rights')}</p>
          <div className="flex gap-4">
            <button type="button" onClick={() => setLegal('terms')} className="hover:text-stone-300">{tr('Termos de Reserva', 'Booking Terms', 'Conditions de réservation')}</button>
            <button type="button" onClick={() => setLegal('privacy')} className="hover:text-stone-300">{tr('Política de Privacidade', 'Privacy Policy', 'Politique de confidentialité')}</button>
          </div>
        </div>

      </div>
      <LegalModal doc={legal} onClose={() => setLegal(null)} />
    </footer>
  );
}
