import { useCallback, useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

const DEFAULT_INTERVAL_MS = 6000;

type UseCarouselOptions = {
  length: number;
  interval?: number;
};

export function useCarousel({ length, interval = DEFAULT_INTERVAL_MS }: UseCarouselOptions) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);

  const next = useCallback(() => setActiveIndex((index) => (index + 1) % length), [length]);

  const isPlaying = !prefersReducedMotion && !isInteracting && length > 1;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(next, interval);
    return () => window.clearInterval(timer);
  }, [isPlaying, interval, next]);

  return {
    activeIndex,
    isPlaying,
    goTo: setActiveIndex,
    pauseWhileInteracting: () => setIsInteracting(true),
    resumeAfterInteracting: () => setIsInteracting(false),
  };
}
