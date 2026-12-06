import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2.5 rounded-full font-sans text-sm font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        solidNavy:
          'bg-action text-limestone hover:bg-action-hover shadow-elevated',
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
          'bg-transparent text-action underline-offset-4 hover:underline px-0',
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
