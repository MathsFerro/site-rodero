import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'p';
type HeadingSize = 'xl' | 'lg' | 'md' | 'sm';

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: HeadingLevel;
  size?: HeadingSize;
};

const sizeClasses: Record<HeadingSize, string> = {
  xl: 'text-3xl sm:text-4xl lg:text-5xl',
  lg: 'text-2xl sm:text-3xl lg:text-4xl',
  md: 'text-xl sm:text-2xl',
  sm: 'text-lg',
};

export function Heading({ as: Tag = 'h2', size = 'lg', className, ...props }: HeadingProps) {
  return (
    <Tag
      className={cn('font-heading leading-tight font-bold', sizeClasses[size], className)}
      {...props}
    />
  );
}
