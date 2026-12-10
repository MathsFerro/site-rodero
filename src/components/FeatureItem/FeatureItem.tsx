import type { Feature } from '@/domain/feature';
import { ArrowLink, Heading, IconCircle } from '@/components/ui';

type FeatureItemProps = {
  feature: Feature;
};

export function FeatureItem({ feature }: FeatureItemProps) {
  return (
    <article className="flex flex-col items-center text-center">
      <IconCircle icon={feature.icon} size="lg" tone="dark" />
      <Heading as="h3" size="sm" className="mt-6 text-ink">
        {feature.title}
      </Heading>
      <p className="mt-3 max-w-xs text-muted">{feature.description}</p>
      {feature.link && (
        <ArrowLink href={feature.link.href} className="mt-4">
          {feature.link.label}
        </ArrowLink>
      )}
    </article>
  );
}
