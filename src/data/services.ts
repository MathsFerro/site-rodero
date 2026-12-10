import { Cpu, HardDrive, Laptop, Monitor, Printer, Sparkles } from 'lucide-react';
import type { NavItem } from '@/domain/navigation';
import type { Service } from '@/domain/service';
import { SECTION_IDS } from './navigation';

// TODO: ver TODO.md (descrições definitivas)
export const services: Service[] = [
  {
    id: 'computadores',
    icon: Monitor,
    title: 'Conserto de computadores',
    description: 'Diagnóstico e reparo de desktops que não ligam, travam ou reiniciam sozinhos.',
  },
  {
    id: 'notebooks',
    icon: Laptop,
    title: 'Conserto de notebooks',
    description: 'Tela, teclado, carcaça, dobradiça, bateria e placa: cuidamos do seu notebook.',
  },
  {
    id: 'impressoras',
    icon: Printer,
    title: 'Conserto de impressoras',
    description:
      'Manutenção de impressoras jato de tinta e laser, atolamentos e falhas de impressão.',
  },
  {
    id: 'limpeza',
    icon: Sparkles,
    title: 'Limpeza',
    description: 'Limpeza interna e troca de pasta térmica para evitar superaquecimento.',
  },
  {
    id: 'formatacao',
    icon: HardDrive,
    title: 'Formatação',
    description: 'Formatação, instalação de sistema e programas, com backup dos seus arquivos.',
  },
  {
    id: 'troca-de-pecas',
    icon: Cpu,
    title: 'Troca de peças',
    description: 'Upgrade de memória, SSD, fonte e outras peças para mais desempenho.',
  },
];

export const servicesSection = {
  eyebrow: 'Serviços',
  title: 'Tudo o que seu equipamento precisa',
  description: 'Consertos e manutenções com transparência no orçamento e garantia no serviço.',
  ctaLabel: 'Solicitar orçamento',
} as const;

export const serviceLinks: NavItem[] = services.map((service) => ({
  label: service.title,
  href: `#${SECTION_IDS.services}`,
}));

export const serviceTitles = services.map((service) => service.title);
