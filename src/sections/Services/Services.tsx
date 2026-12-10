import { ServiceCard } from '@/components/ServiceCard';
import { Container, Section, SectionTitle } from '@/components/ui';
import { whatsappLinkFor } from '@/data/contact';
import { SECTION_IDS } from '@/data/navigation';
import { services, servicesSection } from '@/data/services';

export function Services() {
  return (
    <Section id={SECTION_IDS.services} tone="surface" aria-labelledby="services-title">
      <Container>
        <SectionTitle
          id="services-title"
          eyebrow={servicesSection.eyebrow}
          title={servicesSection.title}
          description={servicesSection.description}
          align="center"
        />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.id}>
              <ServiceCard
                service={service}
                ctaLabel={servicesSection.ctaLabel}
                ctaHref={whatsappLinkFor(service.title)}
              />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
