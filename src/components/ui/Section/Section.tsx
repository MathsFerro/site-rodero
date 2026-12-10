import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type SectionTone = 'light' | 'surface' | 'dark';

type SectionProps = HTMLAttributes<HTMLElement> & {
  tone?: SectionTone;
};

const toneClasses: Record<SectionTone, string> = {
  light: 'bg-white',
  surface: 'bg-surface',
  dark: 'bg-ink text-white',
};

export function Section({ tone = 'light', className, ...props }: SectionProps) {
  return (
    <section className={cn('py-16 sm:py-20 lg:py-24', toneClasses[tone], className)} {...props} />
  );
}
