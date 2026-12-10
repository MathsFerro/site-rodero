import type { LucideIcon } from 'lucide-react';
import type { CtaLink } from './cta';

export type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  image?: string;
  imageAlt?: string;
  cta: CtaLink;
  secondaryCta?: CtaLink;
};
