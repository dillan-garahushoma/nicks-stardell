import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'btn-tactile inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:bg-surface-border disabled:text-surface',
  {
    variants: {
      variant: {
        primary:
          'bg-[rgb(var(--btn-primary-bg))] text-[rgb(var(--btn-primary-text))] hover:bg-[rgb(var(--btn-primary-bg-hover))] shadow-elevated',
        secondary:
          'border border-[rgb(var(--btn-secondary-border))] bg-[rgb(var(--btn-secondary-bg))] text-[rgb(var(--btn-secondary-text))] hover:bg-[rgb(var(--btn-secondary-bg-hover))]',
        quiet:
          'bg-transparent text-[rgb(var(--btn-quiet-text))] hover:bg-[rgb(var(--btn-quiet-bg-hover))] underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-6 text-[0.9375rem]',
        lg: 'h-12 px-7 text-base',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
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
