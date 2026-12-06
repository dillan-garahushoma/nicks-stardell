import * as React from 'react';
import { cn } from '@/lib/utils';

interface StardellEmblemProps {
  className?: string;
  strokeColor?: string;
}

/**
 * Reconstructed vector geometry of the Stardell architectural star/spark mark.
 * Uses an open angular 5-point silhouette bisected by a diagonal spark channel.
 */
export function StardellEmblem({ className = 'h-9 w-9', strokeColor = 'currentColor' }: StardellEmblemProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g
        stroke={strokeColor}
        strokeWidth="4.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        <path d="M58 34 L50 11 L40 40 L10 40 L34 58 L25 87" />
        <path d="M62 40 L90 40 L25 87" />
        <path d="M52 67 L75 87 L65 58" />
      </g>
    </svg>
  );
}

interface StardellLogoProps {
  variant?: 'light' | 'dark' | 'mono';
  showWordmark?: boolean;
  className?: string;
  emblemClassName?: string;
}

/**
 * Official Stardell Electrical lockup: reconstructed vector emblem paired
 * with properly typeset Space Grotesk & Instrument Sans wordmark.
 */
export function StardellLogo({
  variant = 'dark',
  showWordmark = true,
  className,
  emblemClassName = 'h-9 w-9 sm:h-10 sm:w-10',
}: StardellLogoProps) {
  const isLightInk = variant === 'light';
  const primaryColor = variant === 'mono' ? 'text-black' : isLightInk ? 'text-limestone' : 'text-navy';
  const descriptorColor =
    variant === 'mono' ? 'text-black/80' : isLightInk ? 'text-limestone/70' : 'text-ink-muted';

  return (
    <span className={cn('inline-flex items-center gap-3 select-none', primaryColor, className)}>
      <StardellEmblem className={cn('shrink-0', emblemClassName)} />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.125rem] sm:text-[1.25rem] font-semibold tracking-[0.18em] uppercase">
            STARDELL
          </span>
          <span
            className={cn(
              'mt-0.5 font-sans text-[0.625rem] sm:text-[0.6875rem] font-medium tracking-[0.34em] uppercase',
              descriptorColor
            )}
          >
            ELECTRICAL
          </span>
        </span>
      )}
    </span>
  );
}
