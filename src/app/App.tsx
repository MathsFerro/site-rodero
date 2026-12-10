import { Analytics } from '@vercel/analytics/react';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { SkipLink } from '@/components/layout/SkipLink';
import { about } from '@/data/about';
import { allContactDetails, contact, floatingWhatsAppLabel, whatsappLink } from '@/data/contact';
import { headerCta } from '@/data/cta';
import { credits, footerContent } from '@/data/footer';
import { navigation, SECTION_IDS } from '@/data/navigation';
import { serviceLinks } from '@/data/services';
import { site } from '@/data/site';
import { HomePage } from '@/pages/HomePage';
import { TopBar } from '@/sections/TopBar';

const HOME_HREF = `#${SECTION_IDS.home}`;

export function App() {
  return (
    <>
      <SkipLink targetId={SECTION_IDS.main} label="Pular para o conteúdo" />
      <TopBar />
      <Header
        siteName={site.name}
        siteSubtitle={site.logoSubtitle}
        homeHref={HOME_HREF}
        navigation={navigation}
        cta={headerCta}
      />
      <main id={SECTION_IDS.main} tabIndex={-1} className="outline-none">
        <HomePage />
      </main>
      <Footer
        siteName={site.name}
        siteSubtitle={site.logoSubtitle}
        homeHref={HOME_HREF}
        description={about.footerText}
        content={footerContent}
        credits={credits}
        navigation={navigation}
        serviceLinks={serviceLinks}
        contactChannels={allContactDetails}
        socialLinks={contact.socialLinks}
      />
      <FloatingWhatsApp href={whatsappLink} label={floatingWhatsAppLabel} />
      <Analytics />
    </>
  );
}
