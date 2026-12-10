import { QuoteForm } from '@/components/QuoteForm';
import { Button, Container, SectionTitle } from '@/components/ui';
import { contact } from '@/data/contact';
import { quoteForm, quoteSection, quoteServiceOptions } from '@/data/quote';

export function QuoteSection() {
  return (
    <section aria-labelledby="quote-title" className="relative overflow-hidden bg-ink">
      <div
        className="absolute inset-y-0 right-0 hidden w-1/2 bg-linear-to-br from-primary to-primary-dark lg:block"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle,var(--color-accent)_1px,transparent_1px)] [background-size:22px_22px] opacity-25" />
      </div>
      <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:py-24">
        <div className="text-center lg:text-left">
          <SectionTitle
            id="quote-title"
            eyebrow={quoteSection.eyebrow}
            title={quoteSection.title}
            description={quoteSection.description}
            tone="light"
            align="responsive"
          />
          <Button href={quoteSection.cta.href} size="lg" className="mt-8">
            {quoteSection.cta.label}
          </Button>
        </div>
        <QuoteForm
          content={quoteForm}
          serviceOptions={quoteServiceOptions}
          whatsappPhone={contact.whatsapp}
          className="mx-auto w-full max-w-md lg:mr-0"
        />
      </Container>
    </section>
  );
}
