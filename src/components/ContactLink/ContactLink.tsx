import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';
import { externalLinkProps } from '@/lib/links';

type ContactLinkProps = {
  icon: LucideIcon;
  label: string;
  href?: string;
  className?: string;
};

export function ContactLink({ icon: Icon, label, href, className }: ContactLinkProps) {
  const content = (
    <>
      <Icon size={16} className="shrink-0 text-accent" aria-hidden="true" />
      <span>{label}</span>
    </>
  );
  const classes = cn('inline-flex items-center gap-2', className);

  if (!href) return <span className={classes}>{content}</span>;

  return (
    <a
      href={href}
      className={cn(classes, 'transition-colors hover:text-accent')}
      {...externalLinkProps(href)}
    >
      {content}
    </a>
  );
}
