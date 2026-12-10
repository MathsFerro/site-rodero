import { cn } from '@/lib/cn';
import { LogoMark } from './LogoMark';

type LogoProps = {
  name: string;
  subtitle?: string;
  href: string;
  tone?: 'dark' | 'light';
  className?: string;
};

// TODO: ver TODO.md (substituir pelo logo definitivo)
export function Logo({ name, subtitle, href, tone = 'dark', className }: LogoProps) {
  const isLight = tone === 'light';

  return (
    <a
      href={href}
      className={cn('inline-flex items-center gap-2.5', className)}
      aria-label={`${name}${subtitle ? ` ${subtitle}` : ''}, voltar ao início`}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-heading text-2xl font-bold tracking-tight',
            isLight ? 'text-white' : 'text-ink',
          )}
        >
          {name}
          <span className="text-accent">.</span>
        </span>
        {subtitle && (
          <span
            className={cn(
              'mt-1 text-[0.6875rem] font-medium tracking-[0.18em] uppercase',
              isLight ? 'text-muted-light' : 'text-muted',
            )}
          >
            {subtitle}
          </span>
        )}
      </span>
    </a>
  );
}
