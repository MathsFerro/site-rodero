import { Carousel } from '@/components/Carousel';
import { heroSlides } from '@/data/hero';
import { SECTION_IDS } from '@/data/navigation';
import { site } from '@/data/site';
import { HeroSlide } from './HeroSlide';

export function Hero() {
  return (
    <section id={SECTION_IDS.home} aria-labelledby="hero-title">
      <h1 id="hero-title" className="sr-only">
        {site.fullName}: {site.tagline}
      </h1>
      <Carousel
        items={heroSlides}
        getKey={(slide) => slide.id}
        renderItem={(slide) => <HeroSlide slide={slide} />}
        label="Destaques da Rodero"
      />
    </section>
  );
}
