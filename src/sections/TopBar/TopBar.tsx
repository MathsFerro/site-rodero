import { Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import { ContactLink } from '@/components/ContactLink';
import { SocialLinks } from '@/components/SocialLinks';
import { Container } from '@/components/ui';
import { contact, emailLink, phoneLink, whatsappLink } from '@/data/contact';

export function TopBar() {
  return (
    <div className="border-b border-white/10 bg-ink text-sm text-muted-light">
      <Container className="flex h-10 items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <ContactLink icon={MessageCircle} label="WhatsApp" href={whatsappLink} />
          <ContactLink
            icon={Phone}
            label={contact.phone}
            href={phoneLink}
            className="hidden sm:inline-flex"
          />
          <ContactLink
            icon={Mail}
            label={contact.email}
            href={emailLink}
            className="hidden md:inline-flex"
          />
        </div>
        <div className="flex items-center gap-4">
          <ContactLink
            icon={Clock}
            label={contact.businessHours}
            className="hidden lg:inline-flex"
          />
          <SocialLinks links={contact.socialLinks} size="sm" className="hidden sm:flex" />
        </div>
      </Container>
    </div>
  );
}
