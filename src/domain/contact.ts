import type { LucideIcon } from 'lucide-react';

export type SocialNetwork = 'instagram' | 'facebook' | 'whatsapp';

export type SocialLink = {
  network: SocialNetwork;
  label: string;
  href: string;
};

export type Address = {
  street: string;
  number: string;
  complement?: string;
  district: string;
  city: string;
  state: string;
  zipCode: string;
};

export type WeekDay =
  'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export type OpeningHours = {
  days: WeekDay[];
  /** Formato HH:mm (24h). */
  opens: string;
  closes: string;
};

export type ContactInfo = {
  phone: string;
  whatsapp: string;
  whatsappMessage: string;
  email: string;
  address: Address;
  /** Texto exibido no site. Mantenha em sincronia com `openingHours`. */
  businessHours: string;
  /** Versão estruturada do horário, usada nos dados estruturados (SEO). */
  openingHours: OpeningHours[];
  socialLinks: SocialLink[];
};

export type ContactChannel = {
  id: string;
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
};
