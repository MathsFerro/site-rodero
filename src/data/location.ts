import { env } from '@/lib/env';
import { buildDirectionsUrl, buildMapEmbedUrl } from '@/lib/maps';
import { addressChannel, fullAddress, hoursChannel, mapSearchLink } from './contact';

export const locationSection = {
  eyebrow: 'Localização',
  title: 'Como chegar?',
  description: 'Venha nos visitar na Vila Formosa. Traga seu equipamento para uma avaliação.',
  mapTitle: `Mapa com a localização da Rodero: ${fullAddress}`,
  mapEmbedUrl: buildMapEmbedUrl(`Rodero Assistência Técnica, ${fullAddress}`, env.googleMapsApiKey),
  directions: { label: 'Traçar rota', href: buildDirectionsUrl(fullAddress) },
  openMap: { label: 'Abrir no Google Maps', href: mapSearchLink },
  details: [addressChannel, hoursChannel],
} as const;
