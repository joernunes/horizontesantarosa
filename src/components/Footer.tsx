import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Logo from './Logo';
import { pagePath } from '../lib/pages';
import { EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER, ADDRESS_LINES } from '../config';

export default function Footer() {
  const { lang, t, tr } = useLanguage();

  return (
    <footer id="contacto" className="bg-stone-950 text-stone-300 py-16 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 border-b border-stone-800 pb-12">
          <div>
            <div className="mb-6">
              <Logo size="lg" variant="image" theme="dark" />
            </div>
            <p className="text-sm text-stone-400 font-light leading-relaxed">
              {tr('Um lugar acolhedor para ficar enquanto descobre a ilha do Príncipe.', 'A welcoming place to stay while discovering the island of Príncipe.', 'Un lieu accueillant pour séjourner en découvrant l’île de Príncipe.')}
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 tracking-wide uppercase text-xs">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-3 text-sm">
              <li><a href={pagePath('about', lang)} className="hover:text-white transition-colors">{tr('A Casa', 'The Guest House', 'La maison')}</a></li>
              <li><a href={pagePath('accommodation', lang)} className="hover:text-white transition-colors">{t('nav.accommodation')}</a></li>
              <li><a href={pagePath('discover', lang)} className="hover:text-white transition-colors">{tr('Descobrir o Príncipe', 'Discover Príncipe', 'Découvrir Príncipe')}</a></li>
              <li><a href={pagePath('plan', lang)} className="hover:text-white transition-colors">{tr('Planear a Estadia', 'Plan Your Stay', 'Planifier votre séjour')}</a></li>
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
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {PHONE_DISPLAY} (WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0 text-emerald-500" />
                <a href="tel:+2399907230" className="hover:text-white transition-colors">
                  +239 9907230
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
            <a href={pagePath("terms", lang)} className="hover:text-stone-300">{tr('Termos de Reserva', 'Booking Terms', 'Conditions de réservation')}</a>
            <a href={pagePath("privacy", lang)} className="hover:text-stone-300">{tr('Política de Privacidade', 'Privacy Policy', 'Politique de confidentialité')}</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
