'use client';
import { ReactNode } from 'react';
interface Props { children: ReactNode; className?: string; }
export function Reveal({ children, className }: Props) {
  return <div className={className}>{children}</div>;
}
export function QuoteReveal({ children, className }: Props) {
  return <blockquote className={className}>{children}</blockquote>;
}
