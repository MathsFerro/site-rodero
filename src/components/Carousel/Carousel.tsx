import type { ReactNode } from 'react';
import { useCarousel } from '@/hooks/useCarousel';
import { cn } from '@/lib/cn';
import { CarouselDots } from './CarouselDots';

type CarouselProps<T> = {
  items: T[];
  getKey: (item: T) => string;
  renderItem: (item: T, isActive: boolean) => ReactNode;
  label: string;
  interval?: number;
  className?: string;
};

export function Carousel<T>({
  items,
  getKey,
  renderItem,
  label,
  interval,
  className,
}: CarouselProps<T>) {
  const carousel = useCarousel({ length: items.length, interval });

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      className={cn('relative', className)}
      onMouseEnter={carousel.pauseWhileInteracting}
      onMouseLeave={carousel.resumeAfterInteracting}
      onFocus={carousel.pauseWhileInteracting}
      onBlur={carousel.resumeAfterInteracting}
    >
      <div aria-live={carousel.isPlaying ? 'off' : 'polite'}>
        {items.map((item, index) => {
          const isActive = index === carousel.activeIndex;
          return (
            <div
              key={getKey(item)}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} de ${items.length}`}
              aria-hidden={!isActive}
              inert={!isActive}
              className={cn(
                'transition-opacity duration-700',
                isActive ? 'relative opacity-100' : 'absolute inset-0 opacity-0',
              )}
            >
              {renderItem(item, isActive)}
            </div>
          );
        })}
      </div>
      <CarouselDots
        count={items.length}
        activeIndex={carousel.activeIndex}
        onSelect={carousel.goTo}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      />
    </div>
  );
}
