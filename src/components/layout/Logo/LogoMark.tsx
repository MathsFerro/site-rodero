import { cn } from '@/lib/cn';

type LogoMarkProps = {
  className?: string;
};

// Mesmo desenho do public/favicon.svg, usando as cores do tema.
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={cn('size-10 shrink-0', className)} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <path
        d="M20 46V18h13.5c6.4 0 10.5 3.6 10.5 9.2 0 4.2-2.3 7.2-6 8.4L45 46h-8.2l-6.2-9.8H27.4V46zm7.4-16h5.6c2.6 0 4-1.2 4-3.2s-1.4-3.2-4-3.2h-5.6z"
        className="fill-white"
      />
      <circle cx="48" cy="46" r="4" className="fill-accent" />
    </svg>
  );
}
