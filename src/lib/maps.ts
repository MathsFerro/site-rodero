const KEYLESS_EMBED_URL = 'https://maps.google.com/maps';
const EMBED_API_URL = 'https://www.google.com/maps/embed/v1/place';
const MAPS_URL = 'https://www.google.com/maps';

/**
 * Usa a Maps Embed API quando há chave; sem chave, cai no embed público
 * para o mapa continuar funcionando enquanto a chave não é configurada.
 */
export function buildMapEmbedUrl(query: string, apiKey?: string): string {
  const q = encodeURIComponent(query);
  if (apiKey) {
    return `${EMBED_API_URL}?key=${encodeURIComponent(apiKey)}&q=${q}&language=pt-BR&region=BR`;
  }
  return `${KEYLESS_EMBED_URL}?q=${q}&z=16&hl=pt-BR&output=embed`;
}

export function buildDirectionsUrl(destination: string): string {
  return `${MAPS_URL}/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

export function buildMapSearchUrl(query: string): string {
  return `${MAPS_URL}/search/?api=1&query=${encodeURIComponent(query)}`;
}
