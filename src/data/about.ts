import { BadgeCheck, Search, Timer } from 'lucide-react';
import type { Feature } from '@/domain/feature';
import { whatsappLink } from './contact';
import { SECTION_IDS } from './navigation';

// TODO: ver TODO.md (texto "Sobre" definitivo)
export const about = {
  eyebrow: 'Sobre a Rodero',
  title: 'Como podemos ajudar você',
  description:
    'Assistência técnica de informática focada em resolver de verdade: explicamos o problema, passamos o orçamento antes de qualquer serviço e devolvemos seu equipamento funcionando.',
  footerText:
    'Assistência técnica de informática: conserto, manutenção e upgrade de computadores, notebooks e impressoras.',
} as const;

export const aboutFeatures: Feature[] = [
  {
    id: 'diagnostico',
    icon: Search,
    title: 'Diagnóstico preciso',
    description: 'Avaliamos o equipamento com cuidado e explicamos o problema de forma clara.',
    link: { label: 'Saiba mais', href: `#${SECTION_IDS.services}` },
  },
  {
    id: 'agilidade',
    icon: Timer,
    title: 'Atendimento ágil',
    description:
      'Prazos claros e acompanhamento do início ao fim, para você não ficar sem seu equipamento.',
    link: { label: 'Pedir orçamento', href: whatsappLink },
  },
  {
    id: 'garantia',
    icon: BadgeCheck,
    title: 'Garantia no serviço',
    description: 'Peças de qualidade e garantia em todos os consertos realizados.',
    link: { label: 'Fale com a gente', href: `#${SECTION_IDS.contact}` },
  },
];
