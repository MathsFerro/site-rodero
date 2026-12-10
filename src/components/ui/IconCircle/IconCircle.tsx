import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

type IconCircleSize = 'sm' | 'md' | 'lg';
type IconCircleTone = 'primary' | 'soft' | 'dark';

type IconCircleProps = {
  icon: LucideIcon;
  size?: IconCircleSize;
  tone?: IconCircleTone;
  className?: string;
};

const sizeClasses: Record<IconCircleSize, { wrapper: string; icon: number }> = {
  sm: { wrapper: 'size-10', icon: 20 },
  md: { wrapper: 'size-14', icon: 26 },
  lg: { wrapper: 'size-20', icon: 36 },
};

const toneClasses: Record<IconCircleTone, string> = {
  primary: 'bg-primary text-white',
  soft: 'bg-primary-soft text-primary',
  dark: 'bg-ink text-white',
};

export function IconCircle({ icon: Icon, size = 'md', tone = 'soft', className }: IconCircleProps) {
  const { wrapper, icon } = sizeClasses[size];

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full',
        wrapper,
        toneClasses[tone],
        className,
      )}
    >
      <Icon size={icon} aria-hidden="true" />
    </span>
  );
}
