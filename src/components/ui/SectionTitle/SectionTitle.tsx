import { cn } from '@/lib/cn';
import { Heading } from '../Heading';

type SectionTitleProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  /** Trecho do título destacado em azul. */
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
};

function renderTitle(title: string, highlight: string | undefined, highlightClass: string) {
  const index = highlight ? title.indexOf(highlight) : -1;
  if (!highlight || index === -1) return title;

  return (
    <>
      {title.slice(0, index)}
      <span className={highlightClass}>{highlight}</span>
      {title.slice(index + highlight.length)}
    </>
  );
}

export function SectionTitle({
  id,
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  tone = 'dark',
  className,
}: SectionTitleProps) {
  const isLight = tone === 'light';

  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p
          className={cn(
            'mb-3 text-sm font-semibold tracking-widest uppercase',
            isLight ? 'text-accent' : 'text-primary',
          )}
        >
          {eyebrow}
        </p>
      )}
      <Heading id={id} className={isLight ? 'text-white' : 'text-ink'}>
        {renderTitle(title, highlight, isLight ? 'text-accent' : 'text-primary')}
      </Heading>
      {description && (
        <p className={cn('mt-4 text-base sm:text-lg', isLight ? 'text-muted-light' : 'text-muted')}>
          {description}
        </p>
      )}
    </div>
  );
}
