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

export type ContactInfo = {
  phone: string;
  whatsapp: string;
  whatsappMessage: string;
  email: string;
  address: Address;
  businessHours: string;
  socialLinks: SocialLink[];
};

export type ContactChannel = {
  id: string;
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
};
