import { useState } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ADDRESS_LINES, COORDS_DISPLAY, MAPS_EMBED, MAPS_LINK } from '../config';
import Eyebrow from './Eyebrow';

/** Find Us in Príncipe: morada, GPS, ligação ao Google Maps e mapa discreto (carrega ao clicar). */
export default function LocationSection() {
  const { t, tr } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const hasMap = Boolean(MAPS_EMBED && MAPS_LINK);

  const handleCopy = () => {
    navigator.clipboard.writeText(COORDS_DISPLAY);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="localizacao" className="scroll-mt-16 bg-white py-16 md:scroll-mt-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Eyebrow>{tr('Localização', 'Location', 'Localisation')}</Eyebrow>
          <h2 className="mt-5 text-4xl text-stone-900 md:text-5xl">{tr('Encontre-nos no Príncipe', 'Find Us in Príncipe', 'Retrouvez-nous à Príncipe')}</h2>
          <p className="mt-3 font-serif text-2xl italic text-stone-600">{tr('A sua estadia começa em Santa Rosa.', 'Your stay begins in Santa Rosa.', 'Votre séjour commence à Santa Rosa.')}</p>

          <dl className="mt-10 border-t border-stone-200">
            <div className="border-b border-stone-200 py-5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500">{t('location.addressTitle')}</dt>
              <dd className="mt-2 text-stone-800">{ADDRESS_LINES.join(', ')}</dd>
            </div>
            {hasMap && (
              <div className="flex items-center justify-between gap-4 border-b border-stone-200 py-5">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500">{t('location.gps')}</dt>
                  <dd className="mt-2 font-mono text-sm text-stone-800">{COORDS_DISPLAY}</dd>
                </div>
                <button type="button" onClick={handleCopy} className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-forest hover:text-emerald-900">
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? t('location.copied') : t('location.copyCoords')}
                </button>
              </div>
            )}
          </dl>

          {hasMap && (
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 bg-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-emerald-900">
              {t('location.openMaps')} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {hasMap && (
          <div className="lg:col-span-7">
            {mapLoaded ? (
              <iframe
                title={tr('Mapa de localização Horizonte Santa Rosa', 'Horizonte Santa Rosa location map', 'Carte de localisation d’Horizonte Santa Rosa')}
                className="h-[360px] w-full border border-stone-200 lg:h-full lg:min-h-[420px]"
                src={MAPS_EMBED}
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <button type="button" onClick={() => setMapLoaded(true)}
                className="flex h-[260px] w-full flex-col items-center justify-center gap-2 border border-stone-200 bg-stone-50 px-6 text-center transition-colors hover:bg-stone-100 lg:h-full lg:min-h-[420px]">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">{tr('Ver mapa', 'Show map', 'Afficher la carte')}</span>
                <span className="max-w-xs text-xs text-stone-500">{tr('Liga-se ao Google, que pode definir cookies.', 'Connects to Google, which may set cookies.', 'Se connecte à Google, qui peut déposer des cookies.')}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
