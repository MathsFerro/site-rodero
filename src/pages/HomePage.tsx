import { About } from '@/sections/About';
import { Contact } from '@/sections/Contact';
import { Hero } from '@/sections/Hero';
import { Location } from '@/sections/Location';
import { QuoteSection } from '@/sections/QuoteSection';
import { Services } from '@/sections/Services';

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <QuoteSection />
      <Services />
      <Contact />
      <Location />
    </>
  );
}
