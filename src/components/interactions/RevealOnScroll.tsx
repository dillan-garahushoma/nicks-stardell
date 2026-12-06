import * as React from 'react';
import { cn } from '@/lib/utils';

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Progressive reveal wrapper that keeps content readable at opacity 1
 * so fast scrolling, anchor jumps, and reduced motion never leave sections blank.
 */
export function RevealOnScroll({ children, className }: RevealOnScrollProps) {
  return <div className={cn(className)}>{children}</div>;
}
