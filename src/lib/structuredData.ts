import type { ContactInfo } from '@/domain/contact';
import type { SeoConfig } from '@/domain/seo';
import type { Service } from '@/domain/service';

type SchemaInput = {
  siteName: string;
  contact: ContactInfo;
  services: Service[];
  seo: SeoConfig;
};

export type JsonLd = Record<string, unknown>;

function absoluteUrl(siteUrl: string, path: string): string {
  return new URL(path, siteUrl).toString();
}

function hasPath(href: string): boolean {
  return new URL(href).pathname.length > 1;
}

function buildAddress({ address }: ContactInfo): JsonLd {
  return {
    '@type': 'PostalAddress',
    streetAddress: `${address.street}, ${address.number}${address.complement ? ` - ${address.complement}` : ''}`,
    addressLocality: address.city,
    addressRegion: address.state,
    postalCode: address.zipCode,
    addressCountry: 'BR',
  };
}

function buildOpeningHours({ openingHours }: ContactInfo): JsonLd[] {
  return openingHours.map(({ days, opens, closes }) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: days,
    opens,
    closes,
  }));
}

function buildServiceCatalog(services: Service[]): JsonLd {
  return {
    '@type': 'OfferCatalog',
    name: 'Serviços',
    itemListElement: services.map(({ title, description }) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: title, description },
    })),
  };
}

export function buildLocalBusinessSchema({
  siteName,
  contact,
  services,
  seo,
}: SchemaInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'ComputerStore',
    '@id': `${seo.siteUrl}#business`,
    name: siteName,
    description: seo.description,
    url: seo.siteUrl,
    image: absoluteUrl(seo.siteUrl, seo.ogImage.path),
    telephone: `+${contact.whatsapp}`,
    email: contact.email,
    address: buildAddress(contact),
    openingHoursSpecification: buildOpeningHours(contact),
    areaServed: seo.areaServed,
    hasOfferCatalog: buildServiceCatalog(services),
    sameAs: contact.socialLinks.map(({ href }) => href).filter(hasPath),
  };
}
