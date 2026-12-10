import type { Credits as CreditsData } from '@/domain/footer';
import { externalLinkProps } from '@/lib/links';

type CreditsProps = {
  credits: CreditsData;
  className?: string;
};

export function Credits({ credits, className }: CreditsProps) {
  return (
    <p className={className}>
      {credits.prefix}{' '}
      <a
        href={credits.href}
        className="font-semibold text-white underline-offset-2 hover:underline"
        {...externalLinkProps(credits.href)}
      >
        {credits.author}
      </a>
    </p>
  );
}
