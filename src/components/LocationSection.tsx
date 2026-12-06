import { useState } from 'react';
import { MapPin, Navigation, Plane, Compass, Copy, Check, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ADDRESS_LINES, COORDS_DISPLAY, MAPS_EMBED, MAPS_LINK, WHATSAPP_NUMBER } from '../config';

export default function LocationSection() {
  const { lang, t, tr } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const hasMap = Boolean(MAPS_EMBED && MAPS_LINK);
  const formattedCoords = COORDS_DISPLAY;
  const address = ADDRESS_LINES.join(', ');

  const handleCopy = () => {
    navigator.clipboard.writeText(formattedCoords);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openGoogleMaps = () => {
    window.open(MAPS_LINK, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="localizacao" className="py-24 bg-white border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold tracking-wider uppercase mb-3 border border-emerald-200">
            <Compass className="w-3.5 h-3.5 text-emerald-700" />
            {t('location.badge')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4 tracking-tight">
            {t('location.title')}
          </h2>
          <p className="text-stone-600 text-base md:text-lg font-light">
            {t('location.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Details & Transport */}
          <div className={`${hasMap ? 'lg:col-span-5' : 'lg:col-span-12 max-w-2xl mx-auto w-full'} flex flex-col justify-between space-y-6`}>
            
            {/* Address & GPS Card */}
            <div className="bg-stone-50 p-6 sm:p-8 rounded-xl border border-stone-200">
              <div className="flex items-start gap-3.5 mb-4">
                <div className="p-3 bg-emerald-800 text-white rounded-2xl shadow-sm shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-stone-900 tracking-tight">
                    {t('location.addressTitle')}
                  </h3>
                  <p className="text-stone-600 text-sm font-light mt-1">
                    {address}
                  </p>
                </div>
              </div>

              {hasMap && (
              <>
              {/* Coordinates Box */}
              <div className="mt-6 pt-6 border-t border-stone-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-stone-200">
                <div>
                  <span className="block text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
                    {t('location.gps')}
                  </span>
                  <span className="font-mono text-xs text-stone-800">
                    {formattedCoords}
                  </span>
                </div>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 transition-colors"
                  title="Copiar Coordenadas"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="text-emerald-700 font-semibold">{t('location.copied')}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t('location.copyCoords')}</span>
                    </>
                  )}
                </button>
              </div>

              <button
                onClick={openGoogleMaps}
                className="mt-4 w-full py-3.5 px-4 bg-stone-900 hover:bg-black text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Navigation className="w-4 h-4 text-emerald-400" />
                <span>{t('location.openMaps')}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </button>
              </>
              )}
            </div>

            {/* Airport transfer */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(tr('Olá! Gostaria de combinar um transfer desde o aeroporto.', 'Hello! I would like to arrange an airport transfer.', 'Bonjour ! J’aimerais organiser un transfert depuis l’aéroport.'))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-stone-50 p-5 rounded-2xl border border-stone-200/70 flex items-center gap-4 hover:border-emerald-700/40 transition-colors"
            >
              <Plane className="w-6 h-6 text-emerald-800 shrink-0" />
              <div>
                <p className="font-bold text-stone-900">{t('location.airport')}</p>
                <p className="text-xs text-stone-500 font-light">{t('location.airportDetail')}</p>
              </div>
            </a>

          </div>

          {hasMap && (
          <>
          {/* Right Column: Interactive Map Frame */}
          <div className="lg:col-span-7 bg-stone-100 rounded-xl overflow-hidden border border-stone-200 shadow-inner flex flex-col relative min-h-[420px]">
            {/* Top Bar for Map */}
            <div className="bg-white/90 backdrop-blur px-4 py-3 border-b border-stone-200 flex items-center justify-between text-xs text-stone-600 z-10">
              <span className="flex items-center gap-2 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
                Quinta do Horizonte • Santa Rosa
              </span>
              <span className="text-stone-400 hidden sm:inline">
                {tr('Mapa Interativo', 'Interactive Map', 'Carte interactive')}
              </span>
            </div>

            {mapLoaded ? (
              <iframe
                title={tr('Mapa de localização Horizonte Santa Rosa', 'Horizonte Santa Rosa location map', 'Carte de localisation d’Horizonte Santa Rosa')}
                className="w-full h-full flex-grow min-h-[360px] border-0"
                src={MAPS_EMBED}
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <div className="flex-grow min-h-[360px] flex flex-col items-center justify-center gap-3 p-6 text-center bg-stone-100">
                <p className="text-xs text-stone-500 max-w-xs">
                  {tr('Ao carregar o mapa liga-se ao Google, que pode definir cookies.', 'Loading the map connects to Google, which may set cookies.', 'Le chargement de la carte se connecte à Google, qui peut déposer des cookies.')}
                </p>
                <button
                  type="button"
                  onClick={() => setMapLoaded(true)}
                  className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-sm font-semibold"
                >
                  {tr('Carregar mapa', 'Load map', 'Charger la carte')}
                </button>
              </div>
            )}

            {/* Bottom info bar */}
            <div className="p-3.5 bg-stone-900 text-stone-300 text-xs flex flex-col sm:flex-row items-center justify-between gap-2">
              <span className="font-light">
                {tr('Precisa de transporte ou aluguer de veículo? Fale connosco pelo WhatsApp.', 'Need transportation or car rental? Chat directly with us.', 'Besoin d’un transport ou d’une voiture de location ? Écrivez-nous sur WhatsApp.')}
              </span>
              <a
                href="#reservar"
                className="text-white hover:text-emerald-300 font-semibold underline underline-offset-2 shrink-0"
              >
                {tr('Reservar', 'Book a Stay', 'Réserver')}
              </a>
            </div>
          </div>

          </>
          )}
        </div>

      </div>
    </section>
  );
}
