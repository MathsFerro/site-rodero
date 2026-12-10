import type { SocialLink } from '@/domain/contact';
import { cn } from '@/lib/cn';
import { externalLinkProps } from '@/lib/links';
import { SocialIcon } from '../SocialIcon';

type SocialLinksProps = {
  links: SocialLink[];
  size?: 'sm' | 'md';
  className?: string;
};

const sizeClasses = {
  sm: { link: 'size-8', icon: 16 },
  md: { link: 'size-10', icon: 20 },
} as const;

export function SocialLinks({ links, size = 'md', className }: SocialLinksProps) {
  const { link, icon } = sizeClasses[size];

  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {links.map((social) => (
        <li key={social.network}>
          <a
            href={social.href}
            aria-label={social.label}
            className={cn(
              'inline-flex items-center justify-center rounded-full bg-white/10 text-white',
              link,
            )}
            {...externalLinkProps(social.href)}
          >
            <SocialIcon network={social.network} size={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
