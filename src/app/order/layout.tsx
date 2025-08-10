import type { ReactNode } from 'react';

export default function OrderLayout({ children }: { children: ReactNode }) {
  return <div className="animate-fade-in animate-slide-up">{children}</div>;
}
