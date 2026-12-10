import type { NavItem } from '@/domain/navigation';
import { cn } from '@/lib/cn';

type NavLinksProps = {
  items: NavItem[];
  orientation?: 'horizontal' | 'vertical';
  tone?: 'dark' | 'light';
  onNavigate?: () => void;
  className?: string;
};

export function NavLinks({
  items,
  orientation = 'horizontal',
  tone = 'dark',
  onNavigate,
  className,
}: NavLinksProps) {
  return (
    <ul
      className={cn(
        'flex',
        orientation === 'horizontal' ? 'items-center gap-8' : 'flex-col gap-3',
        className,
      )}
    >
      {items.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            onClick={onNavigate}
            className={cn(
              'font-medium transition-colors',
              tone === 'dark'
                ? 'text-content hover:text-primary'
                : 'text-muted-light hover:text-white',
            )}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
