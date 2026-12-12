import type { SeoConfig } from '@/domain/seo';

// TODO: ver TODO.md (bairros atendidos, coordenadas e imagem de compartilhamento definitiva)
export const seo: SeoConfig = {
  siteUrl: 'https://www.roderoinformatica.com/',
  title: 'Rodero | Assistência técnica de informática em São Paulo',
  description:
    'Conserto de notebook, computador e impressora na Vila Formosa, São Paulo. Limpeza, formatação e troca de peças. Solicite seu orçamento pelo WhatsApp.',
  heading: 'Conserto de notebook, computador e impressora em São Paulo',
  areaServed: ['São Paulo, SP'],
  ogImage: {
    path: '/og-image.png',
    width: 1200,
    height: 630,
    alt: 'Rodero Assistência Técnica: conserto de computadores, notebooks e impressoras',
  },
};
