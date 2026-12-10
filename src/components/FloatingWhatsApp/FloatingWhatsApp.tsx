import { externalLinkProps } from '@/lib/links';
import { WhatsAppIcon } from '../WhatsAppIcon';

type FloatingWhatsAppProps = {
  href: string;
  label: string;
};

export function FloatingWhatsApp({ href, label }: FloatingWhatsAppProps) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      className="fixed right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-ink/25 transition-transform duration-300 hover:scale-110 sm:right-6 sm:size-16"
      {...externalLinkProps(href)}
    >
      <span
        className="absolute inset-0 animate-soft-ping rounded-full bg-whatsapp motion-reduce:hidden"
        aria-hidden="true"
      />
      <WhatsAppIcon size={30} className="relative animate-wiggle motion-reduce:animate-none" />
    </a>
  );
}
