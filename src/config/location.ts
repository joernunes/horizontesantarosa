/**
 * Localização e chegada. TUDO VAZIO ATÉ CONFIRMAÇÃO: nunca inventar coordenadas, distâncias ou tempos.
 * A morada exata e os contactos estão em CONTACT (config/brand.ts). Textos por língua em locales/<lang>/content.ts.
 *
 * Para ativar o mapa: preencher coordinates.lat/lng e pôr coordinates.verified = true
 * (e, opcionalmente, mapsUrl). O componente MapEmbed passa de marcador a mapa com clique para carregar.
 */
export const LOCATION = {
  coordinates: {lat: null as number | null, lng: null as number | null, verified: false},
  /** Ligação Google Maps verificada (https://…). */
  mapsUrl: '',
  /** Nome oficial do aeroporto. */
  airportName: '',
  /** Transfer do aeroporto: disponibilidade confirmada pela propriedade. */
  transfer: {available: null as boolean | null, verified: false},
  /** Tempo de viagem estimado desde o aeroporto, em minutos. */
  estimatedTravelMinutes: null as number | null,
};

export const mapReady = () => LOCATION.coordinates.verified && LOCATION.coordinates.lat !== null && LOCATION.coordinates.lng !== null;

export const mapEmbedUrl = () => `https://maps.google.com/maps?q=${LOCATION.coordinates.lat},${LOCATION.coordinates.lng}&z=15&output=embed`;
