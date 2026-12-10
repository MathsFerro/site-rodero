import { Navigation } from 'lucide-react';
import { ContactCard } from '@/components/ContactCard';
import { MapEmbed } from '@/components/MapEmbed';
import { Button, Container, Section, SectionTitle } from '@/components/ui';
import { locationSection } from '@/data/location';
import { SECTION_IDS } from '@/data/navigation';

export function Location() {
  const { details, directions, openMap } = locationSection;

  return (
    <Section id={SECTION_IDS.location} tone="surface" aria-labelledby="location-title">
      <Container className="grid items-center gap-10 lg:grid-cols-5 lg:gap-14">
        <div className="lg:col-span-2">
          <SectionTitle
            id="location-title"
            eyebrow={locationSection.eyebrow}
            title={locationSection.title}
            description={locationSection.description}
            align="responsive"
          />
          <ul className="mx-auto mt-8 flex max-w-xl flex-col gap-4 lg:max-w-none">
            {details.map(({ id, ...detail }) => (
              <li key={id}>
                <ContactCard {...detail} />
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button href={directions.href} size="lg">
              <Navigation size={18} aria-hidden="true" />
              {directions.label}
            </Button>
            <Button href={openMap.href} variant="outline" size="lg">
              {openMap.label}
            </Button>
          </div>
        </div>
        <MapEmbed
          src={locationSection.mapEmbedUrl}
          title={locationSection.mapTitle}
          className="h-80 shadow-xl ring-1 ring-primary-soft sm:h-96 lg:col-span-3 lg:h-[30rem]"
        />
      </Container>
    </Section>
  );
}
