import { Laptop, Printer, Sparkles } from 'lucide-react';
import type { CtaLink } from '@/domain/cta';
import type { HeroSlide } from '@/domain/hero';
import { whatsappLink } from './contact';
import { SECTION_IDS } from './navigation';

const quoteCta: CtaLink = { label: 'Pedir orçamento', href: whatsappLink };
const servicesCta: CtaLink = { label: 'Ver serviços', href: `#${SECTION_IDS.services}` };

// TODO: ver TODO.md (textos e fotos definitivos de cada slide)
export const heroSlides: HeroSlide[] = [
  {
    id: 'computadores',
    eyebrow: 'Computadores e notebooks',
    title: 'Seu equipamento de volta, funcionando como novo',
    subtitle: 'Diagnóstico preciso e conserto com peças de qualidade, sem enrolação.',
    icon: Laptop,
    cta: quoteCta,
    secondaryCta: servicesCta,
  },
  {
    id: 'impressoras',
    eyebrow: 'Impressoras',
    title: 'Impressora parada? A gente resolve',
    subtitle: 'Manutenção e conserto de impressoras jato de tinta e laser.',
    icon: Printer,
    cta: quoteCta,
    secondaryCta: servicesCta,
  },
  {
    id: 'limpeza',
    eyebrow: 'Limpeza e formatação',
    title: 'Mais velocidade para o seu dia a dia',
    subtitle: 'Limpeza interna, formatação e troca de peças para o seu computador render mais.',
    icon: Sparkles,
    cta: quoteCta,
    secondaryCta: { label: 'Fale com a gente', href: `#${SECTION_IDS.contact}` },
  },
];
