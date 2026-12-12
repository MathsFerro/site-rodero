import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { ContactChannel, ContactInfo } from '@/domain/contact';
import { formatAddress } from '@/lib/address';
import { buildMapSearchUrl } from '@/lib/maps';
import { buildWhatsAppLink } from '@/lib/whatsapp';

export const contact: ContactInfo = {
  // TODO: ver TODO.md (Facebook ainda é provisório)
  phone: '(11) 9 9187-4978',
  whatsapp: '5511991874978',
  whatsappMessage: 'Olá, Rodero! Gostaria de solicitar um orçamento.',
  email: 'roberto@roderoinformatica.com',
  address: {
    street: 'Avenida Doutor Eduardo Cotching',
    number: '1119',
    complement: 'Loja 01',
    district: 'Vila Formosa',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '03356-000',
  },
  businessHours: 'Seg. a sex. 8h30 às 18h · Sáb. 9h às 12h',
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:30',
      closes: '18:00',
    },
    { days: ['Saturday'], opens: '09:00', closes: '12:00' },
  ],
  socialLinks: [
    {
      network: 'instagram',
      label: 'Instagram da Rodero',
      href: 'https://www.instagram.com/tecnicorodero/',
    },
    { network: 'facebook', label: 'Facebook da Rodero', href: 'https://facebook.com/' },
  ],
};

export const fullAddress = formatAddress(contact.address);
export const mapSearchLink = buildMapSearchUrl(fullAddress);

export const whatsappLink = buildWhatsAppLink(contact.whatsapp, contact.whatsappMessage);

export function whatsappLinkFor(subject: string): string {
  return buildWhatsAppLink(
    contact.whatsapp,
    `Olá, Rodero! Gostaria de um orçamento de ${subject.toLowerCase()}.`,
  );
}

export const floatingWhatsAppLabel = 'Conversar com a Rodero no WhatsApp';

export const phoneLink = `tel:+55${contact.phone.replace(/\D/g, '')}`;
export const emailLink = `mailto:${contact.email}`;

export const contactSection = {
  eyebrow: 'Contato',
  title: 'Fale com a Rodero Assistência Técnica',
  highlight: 'Rodero Assistência Técnica',
  description: 'Escolha o canal que preferir. Respondemos o mais rápido possível.',
} as const;

export const addressChannel: ContactChannel = {
  id: 'endereco',
  icon: MapPin,
  label: 'Endereço',
  value: fullAddress,
};

export const hoursChannel: ContactChannel = {
  id: 'horario',
  icon: Clock,
  label: 'Horário de atendimento',
  value: contact.businessHours,
};

export const contactChannels: ContactChannel[] = [
  {
    id: 'whatsapp',
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Enviar mensagem',
    href: whatsappLink,
  },
  { id: 'telefone', icon: Phone, label: 'Telefone', value: contact.phone, href: phoneLink },
  { id: 'email', icon: Mail, label: 'E-mail', value: contact.email, href: emailLink },
];

/** Canais + endereço e horário (usado no rodapé). */
export const allContactDetails: ContactChannel[] = [
  ...contactChannels,
  addressChannel,
  hoursChannel,
];
