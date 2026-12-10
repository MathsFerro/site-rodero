import { useEffect, useRef } from 'react';
import type { CtaLink } from '@/domain/cta';
import type { NavItem } from '@/domain/navigation';
import { Button, Container } from '@/components/ui';
import { NavLinks } from '../NavLinks';

type MobileMenuProps = {
  id: string;
  isOpen: boolean;
  items: NavItem[];
  cta: CtaLink;
  onClose: () => void;
};

function useCloseOnEscape(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);
}

export function MobileMenu({ id, isOpen, items, cta, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useCloseOnEscape(isOpen, onClose);

  useEffect(() => {
    if (isOpen) panelRef.current?.querySelector('a')?.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 top-header z-30 bg-ink/50 lg:hidden" onClick={onClose} />
      <div
        id={id}
        ref={panelRef}
        className="absolute inset-x-0 top-full z-40 border-t border-surface bg-white py-6 shadow-lg lg:hidden"
      >
        <Container className="flex flex-col gap-6">
          <nav aria-label="Menu principal (celular)">
            <NavLinks
              items={items}
              orientation="vertical"
              onNavigate={onClose}
              className="text-lg"
            />
          </nav>
          <Button href={cta.href} onClick={onClose}>
            {cta.label}
          </Button>
        </Container>
      </div>
    </>
  );
}
