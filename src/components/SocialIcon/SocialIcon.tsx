import { MessageCircle } from 'lucide-react';
import type { SocialNetwork } from '@/domain/contact';

type SocialIconProps = {
  network: SocialNetwork;
  size?: number;
};

const strokeProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

function InstagramGlyph() {
  return (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" {...strokeProps} />
      <circle cx="12" cy="12" r="4" {...strokeProps} />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </>
  );
}

function FacebookGlyph() {
  return <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" {...strokeProps} />;
}

export function SocialIcon({ network, size = 20 }: SocialIconProps) {
  if (network === 'whatsapp') return <MessageCircle size={size} aria-hidden="true" />;

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {network === 'instagram' ? <InstagramGlyph /> : <FacebookGlyph />}
    </svg>
  );
}
