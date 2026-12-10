import type { Service } from '@/domain/service';
import { ArrowLink, Heading, IconCircle } from '@/components/ui';

type ServiceCardProps = {
  service: Service;
  ctaLabel: string;
  ctaHref: string;
};

export function ServiceCard({ service, ctaLabel, ctaHref }: ServiceCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-sm ring-1 ring-primary-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/30">
      <div className="flex items-center gap-4">
        <IconCircle icon={service.icon} tone="primary" />
        <Heading as="h3" size="sm" className="text-ink">
          {service.title}
        </Heading>
      </div>
      <p className="mt-4 flex-1 text-muted">{service.description}</p>
      <ArrowLink
        href={ctaHref}
        variant="pill"
        aria-label={`${ctaLabel}: ${service.title}`}
        className="mt-6 self-start"
      >
        {ctaLabel}
      </ArrowLink>
    </article>
  );
}
