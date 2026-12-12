import type { SeoConfig } from '@/domain/seo';
import type { JsonLd } from './structuredData';

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"]/g, (char) => ESCAPES[char]);
}

function meta(attr: 'name' | 'property', key: string, content: string): string {
  return `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`;
}

function buildJsonLdScript(jsonLd: JsonLd): string {
  const json = JSON.stringify(jsonLd).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}

type HeadInput = {
  seo: SeoConfig;
  siteName: string;
  jsonLd: JsonLd;
};

/** Monta as tags de SEO do `<head>` (título, description, canonical, Open Graph, Twitter e JSON-LD). */
export function buildSeoHead({ seo, siteName, jsonLd }: HeadInput): string {
  const imageUrl = new URL(seo.ogImage.path, seo.siteUrl).toString();

  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    meta('name', 'description', seo.description),
    meta('name', 'robots', 'index, follow, max-image-preview:large'),
    `<link rel="canonical" href="${seo.siteUrl}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:locale', 'pt_BR'),
    meta('property', 'og:site_name', siteName),
    meta('property', 'og:url', seo.siteUrl),
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.description),
    meta('property', 'og:image', imageUrl),
    meta('property', 'og:image:width', String(seo.ogImage.width)),
    meta('property', 'og:image:height', String(seo.ogImage.height)),
    meta('property', 'og:image:alt', seo.ogImage.alt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', seo.title),
    meta('name', 'twitter:description', seo.description),
    meta('name', 'twitter:image', imageUrl),
    buildJsonLdScript(jsonLd),
  ].join('\n    ');
}
