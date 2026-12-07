import {MapPin} from 'lucide-react';
import {useState} from 'react';
import {LOCATION, mapEmbedUrl, mapReady} from '../config/location';
import {useI18n} from '../lib/i18n';
import {Button} from './Button';

/**
 * Mapa. Sem coordenadas VERIFICADAS (config/location.ts) mostra só um marcador neutro e não faz nenhum pedido.
 * Com coordenadas verificadas passa a "clicar para carregar" o Google Maps (privacidade: nada é pedido antes do clique).
 */
export function MapEmbed() {
  const {t} = useI18n();
  const [loaded, setLoaded] = useState(false);
  const m = t.location.map;

  if (!mapReady()) {
    return (
      <div data-map="placeholder" role="note" className="flex aspect-[16/9] flex-col items-center justify-center gap-3 border border-dashed border-sand bg-sand/40 px-6 text-center text-muted">
        <MapPin size={28} aria-hidden="true" />
        <p className="text-sm font-medium uppercase tracking-wide">[{m.placeholder}]</p>
      </div>
    );
  }

  return (
    <div data-map="ready" className="relative aspect-[16/9] overflow-hidden border border-sand bg-sand/40">
      {loaded ? (
        <iframe title={m.title} src={mapEmbedUrl()} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
          <p className="max-w-sm text-sm text-muted">{m.consent}</p>
          <button type="button" className="btn btn-primary" onClick={() => setLoaded(true)}>
            {m.load}
          </button>
          {LOCATION.mapsUrl ? (
            <Button href={LOCATION.mapsUrl} variant="secondary">
              {m.open}
            </Button>
          ) : null}
        </div>
      )}
    </div>
  );
}
