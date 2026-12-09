import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import Logo from './Logo';
import LegalModal, { type LegalDoc } from './LegalModal';
import { pagePath } from '../lib/pages';
import { EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER } from '../config';

export default function Footer() {
  const { lang, tr } = useLanguage();
  const [legal, setLegal] = useState<LegalDoc | null>(null);
  const link = 'transition-colors hover:text-white';
  const head = 'mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60';

  return (
    <footer id="contacto" className="bg-forest py-16 text-white/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo size="lg" variant="image" theme="dark" />
            <p className="mt-6 max-w-sm font-serif text-2xl leading-snug text-white">
              {tr('Um lugar acolhedor para ficar enquanto descobre a ilha do Príncipe.', 'A welcoming place to stay while discovering the island of Príncipe.', 'Un lieu accueillant pour séjourner en découvrant l’île de Príncipe.')}
            </p>
          </div>

          <nav className="md:col-span-3" aria-label={tr('Explorar', 'Explore', 'Explorer')}>
            <h4 className={head}>{tr('Explorar', 'Explore', 'Explorer')}</h4>
            <ul className="space-y-3 text-sm">
              <li><a className={link} href={pagePath('about', lang)}>{tr('A Casa', 'The Guest House', 'La maison')}</a></li>
              <li><a className={link} href={pagePath('accommodation', lang)}>{tr('Alojamento', 'Accommodation', 'Hébergement')}</a></li>
              <li><a className={link} href={pagePath('discover', lang)}>{tr('Descobrir o Príncipe', 'Discover Príncipe', 'Découvrir Príncipe')}</a></li>
              <li><a className={link} href={pagePath('plan', lang)}>{tr('Planear a Estadia', 'Plan Your Stay', 'Planifier votre séjour')}</a></li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h4 className={head}>{tr('Contactos', 'Get in Touch', 'Nous contacter')}</h4>
            <ul className="space-y-3 text-sm">
              <li><a className={link} href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp · {PHONE_DISPLAY}</a></li>
              <li><a className={link} href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li>{tr('Santa Rosa, ilha do Príncipe, São Tomé e Príncipe', 'Santa Rosa, Príncipe Island, São Tomé and Príncipe', 'Santa Rosa, île de Príncipe, São Tomé-et-Príncipe')}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-white/60 md:flex-row md:items-center">
          <p>&copy; {new Date().getFullYear()} Horizonte Santa Rosa</p>
          <div className="flex gap-6">
            <button type="button" onClick={() => setLegal('privacy')} className={link}>{tr('Política de Privacidade', 'Privacy Policy', 'Politique de confidentialité')}</button>
            <button type="button" onClick={() => setLegal('terms')} className={link}>{tr('Termos de Reserva', 'Booking Terms', 'Conditions de réservation')}</button>
          </div>
        </div>
      </div>
      <LegalModal doc={legal} onClose={() => setLegal(null)} />
    </footer>
  );
}
