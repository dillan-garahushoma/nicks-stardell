import { cn } from '@/lib/utils';

interface StardellEmblemProps {
  className?: string;
  strokeColor?: string;
}

export function StardellEmblem({
  className = 'h-9 w-9',
  strokeColor = 'currentColor',
}: StardellEmblemProps) {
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

export function StardellLogo({
  variant = 'dark',
  showWordmark = true,
  className,
  emblemClassName = 'h-9 w-9 sm:h-10 sm:w-10',
}: StardellLogoProps) {
  const lockupSrc =
    variant === 'light'
      ? '/brand/stardell-lightning-logo-on-dark.png'
      : '/brand/stardell-lightning-logo.png';

  if (showWordmark) {
    return (
      <img
        src={lockupSrc}
        alt="Stardell Electrical"
        className={cn('block h-auto w-40 object-contain sm:w-48', className)}
        draggable={false}
      />
    );
  }

  return (
    <img
      src={variant === 'light' ? '/brand/stardell-emblem-light.svg' : '/brand/stardell-emblem-dark.svg'}
      alt=""
      aria-hidden="true"
      className={cn('shrink-0 object-contain', emblemClassName, className)}
      draggable={false}
    />
  );
}
