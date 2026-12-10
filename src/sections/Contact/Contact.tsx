import { ContactCard } from '@/components/ContactCard';
import { Container, Section, SectionTitle } from '@/components/ui';
import { contactChannels, contactSection } from '@/data/contact';
import { SECTION_IDS } from '@/data/navigation';

export function Contact() {
  return (
    <Section id={SECTION_IDS.contact} aria-labelledby="contact-title">
      <Container className="max-w-5xl">
        <SectionTitle
          id="contact-title"
          eyebrow={contactSection.eyebrow}
          title={contactSection.title}
          highlight={contactSection.highlight}
          description={contactSection.description}
          align="center"
          className="max-w-4xl"
        />
        <ul className="mt-12 grid divide-y divide-primary-soft border-y border-primary-soft md:grid-cols-3 md:divide-x md:divide-y-0">
          {contactChannels.map(({ id, ...channel }) => (
            <li key={id}>
              <ContactCard {...channel} variant="plain" />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
