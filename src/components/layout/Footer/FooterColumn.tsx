import type { ReactNode } from 'react';

type FooterColumnProps = {
  title: string;
  children: ReactNode;
};

export function FooterColumn({ title, children }: FooterColumnProps) {
  return (
    <div>
      <h2 className="mb-3 font-heading text-sm font-semibold text-accent">{title}</h2>
      {children}
    </div>
  );
}
