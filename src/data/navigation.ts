import type { NavItem } from '@/domain/navigation';

export const SECTION_IDS = {
  home: 'inicio',
  about: 'sobre',
  services: 'servicos',
  contact: 'contato',
  location: 'como-chegar',
  main: 'conteudo',
} as const;

export const navigation: NavItem[] = [
  { label: 'Início', href: `#${SECTION_IDS.home}` },
  { label: 'Sobre', href: `#${SECTION_IDS.about}` },
  { label: 'Serviços', href: `#${SECTION_IDS.services}` },
  { label: 'Contato', href: `#${SECTION_IDS.contact}` },
  { label: 'Como chegar', href: `#${SECTION_IDS.location}` },
];
