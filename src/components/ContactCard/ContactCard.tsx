import type { LucideIcon } from 'lucide-react';
import { IconCircle } from '@/components/ui';
import { cn } from '@/lib/cn';
import { externalLinkProps } from '@/lib/links';

type ContactCardVariant = 'card' | 'plain';

type ContactCardProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  variant?: ContactCardVariant;
};

const variantClasses: Record<ContactCardVariant, { base: string; link: string; label: string }> = {
  card: {
    base: 'flex h-full items-center gap-4 rounded-2xl border border-primary-soft bg-white p-5',
    link: 'transition duration-300 hover:border-primary hover:shadow-md',
    label: 'text-sm font-medium text-muted',
  },
  plain: {
    base: 'group flex h-full flex-col items-center gap-3 px-6 py-8 text-center',
    link: 'transition-colors duration-300 hover:bg-surface',
    label: 'text-xs font-semibold tracking-widest text-muted uppercase',
  },
};

export function ContactCard({
  icon: Icon,
  label,
  value,
  href,
  variant = 'card',
}: ContactCardProps) {
  const styles = variantClasses[variant];
  const isPlain = variant === 'plain';

  const content = (
    <>
      {isPlain ? (
        <Icon size={28} strokeWidth={1.5} className="text-primary" aria-hidden="true" />
      ) : (
        <IconCircle icon={Icon} />
      )}
      <div className="min-w-0">
        <p className={styles.label}>{label}</p>
        <p
          className={cn(
            'font-semibold break-words text-ink',
            isPlain && 'mt-1 text-lg transition-colors group-hover:text-primary',
          )}
        >
          {value}
        </p>
      </div>
    </>
  );

  if (!href) return <div className={styles.base}>{content}</div>;

  return (
    <a href={href} className={cn(styles.base, styles.link)} {...externalLinkProps(href)}>
      {content}
    </a>
  );
}
