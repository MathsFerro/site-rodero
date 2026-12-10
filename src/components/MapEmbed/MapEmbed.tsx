import { cn } from '@/lib/cn';

type MapEmbedProps = {
  src: string;
  title: string;
  className?: string;
};

export function MapEmbed({ src, title, className }: MapEmbedProps) {
  return (
    <iframe
      src={src}
      title={title}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={cn('h-80 w-full rounded-3xl border-0', className)}
    />
  );
}
