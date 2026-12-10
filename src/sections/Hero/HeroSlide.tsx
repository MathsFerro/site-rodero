import type { HeroSlide as HeroSlideData } from '@/domain/hero';
import { Button, Container, Heading } from '@/components/ui';
import { HeroVisual } from './HeroVisual';

type HeroSlideProps = {
  slide: HeroSlideData;
};

export function HeroSlide({ slide }: HeroSlideProps) {
  return (
    <div className="relative flex min-h-[34rem] items-center overflow-hidden bg-linear-to-br from-ink via-ink-soft to-primary-dark py-20 sm:min-h-[38rem] lg:min-h-[42rem]">
      {slide.image && (
        <img
          src={slide.image}
          alt={slide.imageAlt ?? ''}
          className="absolute inset-0 size-full object-cover opacity-30"
        />
      )}
      <Container className="relative grid items-center gap-10 pb-16 lg:grid-cols-2">
        <div className="text-center sm:text-left">
          <p className="mb-4 text-sm font-semibold tracking-widest text-accent uppercase">
            {slide.eyebrow}
          </p>
          <Heading as="p" size="xl" className="text-white">
            {slide.title}
          </Heading>
          <p className="mt-5 max-w-xl text-lg text-muted-light max-sm:mx-auto">{slide.subtitle}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            <Button href={slide.cta.href} size="lg">
              {slide.cta.label}
            </Button>
            {slide.secondaryCta && (
              <Button href={slide.secondaryCta.href} variant="outline-light" size="lg">
                {slide.secondaryCta.label}
              </Button>
            )}
          </div>
        </div>
        <HeroVisual icon={slide.icon} />
      </Container>
    </div>
  );
}
