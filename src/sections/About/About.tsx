import { FeatureItem } from '@/components/FeatureItem';
import { Container, Section, SectionTitle } from '@/components/ui';
import { about, aboutFeatures } from '@/data/about';
import { SECTION_IDS } from '@/data/navigation';

export function About() {
  return (
    <Section id={SECTION_IDS.about} aria-labelledby="about-title">
      <Container>
        <SectionTitle
          id="about-title"
          eyebrow={about.eyebrow}
          title={about.title}
          description={about.description}
          align="center"
        />
        <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {aboutFeatures.map((feature) => (
            <li key={feature.id}>
              <FeatureItem feature={feature} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
