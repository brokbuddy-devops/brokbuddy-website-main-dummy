import type { ReactNode } from 'react';
import { playfairDisplay } from '@/lib/fonts';

export default function BrochureLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <div className={`${playfairDisplay.variable} brochure-page`}>{children}</div>;
}
