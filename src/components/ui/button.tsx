import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'btn-tactile inline-flex items-center justify-center gap-2.5 rounded-full font-sans text-sm font-medium whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-text focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        gold:
          'bg-gold text-navy hover:bg-gold-hover shadow-[0_10px_28px_-10px_rgba(240,180,24,0.5)]',
        solidNavy:
          'bg-navy text-limestone hover:bg-navy-slate shadow-elevated',
        solidLight:
          'bg-limestone text-navy hover:bg-white shadow-elevated',
        glassDark:
          'glass-pill text-limestone',
        glassLight:
          'glass-pill-light text-ink hover:bg-white',
        outlineDark:
          'border border-hairline bg-transparent text-ink hover:bg-stone/70',
        outlineLight:
          'border border-limestone/30 bg-transparent text-limestone hover:bg-white/10 hover:border-limestone/50',
        ghost:
          'bg-transparent text-ink hover:bg-stone/60',
        link:
          'bg-transparent text-gold-text underline-offset-4 hover:underline px-0',
      },
      size: {
        sm: 'h-9 px-4 text-xs',
        md: 'h-11 px-6 text-sm',
        lg: 'h-12 px-7 text-sm sm:text-[0.9375rem]',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'solidNavy',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = 'Button';
