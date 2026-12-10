import type { LucideIcon } from 'lucide-react';

type HeroVisualProps = {
  icon: LucideIcon;
};

// Ilustração provisória até as fotos chegarem (ver TODO.md).
export function HeroVisual({ icon: Icon }: HeroVisualProps) {
  return (
    <div
      className="relative mx-auto hidden size-80 items-center justify-center lg:flex"
      aria-hidden="true"
    >
      <span className="absolute inset-0 rounded-full border border-white/10" />
      <span className="absolute inset-8 rounded-full border border-white/15" />
      <span className="absolute inset-16 rounded-full bg-primary/40 blur-2xl" />
      <span className="relative flex size-40 items-center justify-center rounded-full bg-primary text-white shadow-2xl">
        <Icon size={72} strokeWidth={1.5} />
      </span>
      <span className="absolute top-10 right-6 size-5 rounded-full bg-accent" />
      <span className="absolute bottom-12 left-4 size-3 rounded-full bg-accent/70" />
    </div>
  );
}
