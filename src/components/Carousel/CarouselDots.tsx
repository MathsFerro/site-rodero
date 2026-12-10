import { cn } from '@/lib/cn';

type CarouselDotsProps = {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  className?: string;
};

export function CarouselDots({ count, activeIndex, onSelect, className }: CarouselDotsProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          onClick={() => onSelect(index)}
          aria-label={`Ir para o slide ${index + 1}`}
          aria-current={index === activeIndex}
          className={cn(
            'h-2.5 rounded-full transition-all duration-300',
            index === activeIndex ? 'w-8 bg-accent' : 'w-2.5 bg-white/50 hover:bg-white',
          )}
        />
      ))}
    </div>
  );
}
