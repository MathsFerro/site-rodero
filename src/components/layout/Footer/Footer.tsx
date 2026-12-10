import type { ContactChannel, SocialLink } from '@/domain/contact';
import type { Credits as CreditsData, FooterContent } from '@/domain/footer';
import type { NavItem } from '@/domain/navigation';
import { Container } from '@/components/ui';
import { ContactLink } from '../../ContactLink';
import { SocialLinks } from '../../SocialLinks';
import { Credits } from '../Credits';
import { Logo } from '../Logo';
import { NavLinks } from '../NavLinks';
import { FooterColumn } from './FooterColumn';

type FooterProps = {
  siteName: string;
  siteSubtitle: string;
  homeHref: string;
  description: string;
  content: FooterContent;
  credits: CreditsData;
  navigation: NavItem[];
  serviceLinks: NavItem[];
  contactChannels: ContactChannel[];
  socialLinks: SocialLink[];
};

const linkListClasses = 'gap-2 text-sm';

export function Footer({
  siteName,
  siteSubtitle,
  homeHref,
  description,
  content,
  credits,
  navigation,
  serviceLinks,
  contactChannels,
  socialLinks,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-muted-light">
      <Container className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Logo name={siteName} subtitle={siteSubtitle} href={homeHref} tone="light" />
          <p className="text-sm leading-relaxed">{description}</p>
        </div>
        <FooterColumn title={content.quickLinksTitle}>
          <nav aria-label="Rodapé">
            <NavLinks
              items={navigation}
              orientation="vertical"
              tone="light"
              className={linkListClasses}
            />
          </nav>
        </FooterColumn>
        <FooterColumn title={content.servicesTitle}>
          <NavLinks
            items={serviceLinks}
            orientation="vertical"
            tone="light"
            className={linkListClasses}
          />
        </FooterColumn>
        <FooterColumn title={content.contactTitle}>
          <address className="flex flex-col gap-2 text-sm not-italic">
            {contactChannels.map((channel) => (
              <ContactLink
                key={channel.id}
                icon={channel.icon}
                label={channel.value}
                href={channel.href}
              />
            ))}
          </address>
        </FooterColumn>
      </Container>
      <div className="border-t border-white/10">
        <Container className="grid items-center gap-3 py-4 text-center text-xs sm:grid-cols-3">
          <p className="sm:text-left">
            © {year} {siteName}. {content.rightsReserved}
          </p>
          <Credits credits={credits} />
          <SocialLinks links={socialLinks} size="sm" className="justify-center sm:justify-end" />
        </Container>
      </div>
    </footer>
  );
}
