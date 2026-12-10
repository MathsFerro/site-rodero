import { ArrowRight } from 'lucide-react';
import type { AnchorHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { externalLinkProps } from '@/lib/links';

type ArrowLinkVariant = 'text' | 'pill';

type ArrowLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: ArrowLinkVariant;
};

const variantClasses: Record<ArrowLinkVariant, string> = {
  text: 'text-primary hover:text-primary-dark',
  pill: 'rounded-full bg-primary-soft px-4 py-2 text-primary hover:bg-primary hover:text-white',
};

export function ArrowLink({
  href,
  variant = 'text',
  className,
  children,
  ...props
}: ArrowLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        'inline-flex items-center gap-1 text-sm font-semibold transition-colors',
        variantClasses[variant],
        className,
      )}
      {...externalLinkProps(href)}
      {...props}
    >
      {children}
      <ArrowRight size={16} aria-hidden="true" />
    </a>
  );
}
