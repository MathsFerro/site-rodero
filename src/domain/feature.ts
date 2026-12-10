import type { LucideIcon } from 'lucide-react';
import type { CtaLink } from './cta';

export type Feature = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  link?: CtaLink;
};
