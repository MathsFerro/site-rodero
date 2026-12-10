import { Menu, X } from 'lucide-react';
import { useCallback, useRef } from 'react';
import type { CtaLink } from '@/domain/cta';
import type { NavItem } from '@/domain/navigation';
import { Button, Container } from '@/components/ui';
import { useDisclosure } from '@/hooks/useDisclosure';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/lib/cn';
import { Logo } from '../Logo';
import { MobileMenu } from '../MobileMenu';
import { NavLinks } from '../NavLinks';

type HeaderProps = {
  siteName: string;
  siteSubtitle: string;
  homeHref: string;
  navigation: NavItem[];
  cta: CtaLink;
};

const MOBILE_MENU_ID = 'menu-mobile';

export function Header({ siteName, siteSubtitle, homeHref, navigation, cta }: HeaderProps) {
  const isScrolled = useScrolled();
  const menu = useDisclosure();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { close } = menu;

  const closeMenu = useCallback(() => {
    close();
    toggleRef.current?.focus();
  }, [close]);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 bg-ink transition-shadow duration-300',
        isScrolled && 'shadow-lg shadow-ink/30',
      )}
    >
      <Container className="flex h-header items-center justify-between gap-6">
        <Logo name={siteName} subtitle={siteSubtitle} href={homeHref} tone="light" />
        <nav aria-label="Menu principal" className="hidden lg:block">
          <NavLinks items={navigation} tone="light" />
        </nav>
        <Button href={cta.href} className="hidden lg:inline-flex">
          {cta.label}
        </Button>
        <button
          ref={toggleRef}
          type="button"
          onClick={menu.toggle}
          aria-expanded={menu.isOpen}
          aria-controls={MOBILE_MENU_ID}
          aria-label={menu.isOpen ? 'Fechar menu' : 'Abrir menu'}
          className="inline-flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
        >
          {menu.isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </Container>
      <MobileMenu
        id={MOBILE_MENU_ID}
        isOpen={menu.isOpen}
        items={navigation}
        cta={cta}
        onClose={closeMenu}
      />
    </header>
  );
}
