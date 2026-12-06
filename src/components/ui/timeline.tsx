import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Check, CircleDot, Clock, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

const timelineVariants = cva('relative flex', {
  variants: {
    variant: {
      default: 'gap-5',
      compact: 'gap-3',
      spacious: 'gap-8',
    },
    orientation: {
      vertical: 'flex-col',
      horizontal: 'flex-row',
    },
  },
  defaultVariants: {
    variant: 'default',
    orientation: 'vertical',
  },
});

const timelineItemVariants = cva('relative flex gap-4', {
  variants: {
    orientation: {
      vertical: 'flex-row pb-1',
      horizontal: 'flex-col min-w-[11rem] sm:min-w-[12.5rem] flex-1 shrink-0 pb-2',
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
});

const timelineConnectorVariants = cva('transition-colors duration-200', {
  variants: {
    orientation: {
      vertical: 'absolute left-[15px] top-9 bottom-[-20px] w-px',
      horizontal: 'absolute top-[15px] left-9 right-[-16px] h-px',
    },
    surface: {
      light: '',
      dark: '',
    },
    status: {
      default: '',
      completed: '',
      active: '',
      pending: '',
      error: '',
    },
  },
  compoundVariants: [
    { surface: 'light', status: 'default', class: 'bg-hairline' },
    { surface: 'light', status: 'completed', class: 'bg-action' },
    { surface: 'light', status: 'active', class: 'bg-action/50' },
    { surface: 'light', status: 'pending', class: 'bg-hairline' },
    { surface: 'light', status: 'error', class: 'bg-red-600/60' },
    { surface: 'dark', status: 'default', class: 'bg-white/15' },
    { surface: 'dark', status: 'completed', class: 'bg-limestone/80' },
    { surface: 'dark', status: 'active', class: 'bg-limestone/45' },
    { surface: 'dark', status: 'pending', class: 'bg-white/15' },
    { surface: 'dark', status: 'error', class: 'bg-red-400/70' },
  ],
  defaultVariants: {
    orientation: 'vertical',
    surface: 'light',
    status: 'default',
  },
});

const timelineIconVariants = cva(
  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200',
  {
    variants: {
      surface: {
        light: '',
        dark: '',
      },
      status: {
        default: '',
        completed: '',
        active: '',
        pending: '',
        error: '',
      },
    },
    compoundVariants: [
      {
        surface: 'light',
        status: 'default',
        class: 'border-hairline bg-limestone text-ink-muted',
      },
      {
        surface: 'light',
        status: 'completed',
        class: 'border-action bg-action text-limestone',
      },
      {
        surface: 'light',
        status: 'active',
        class: 'border-action bg-white text-action ring-4 ring-action/10',
      },
      {
        surface: 'light',
        status: 'pending',
        class: 'border-hairline bg-limestone text-ink-muted/75',
      },
      {
        surface: 'light',
        status: 'error',
        class: 'border-red-600 bg-red-600 text-white',
      },
      {
        surface: 'dark',
        status: 'default',
        class: 'border-white/20 bg-navy text-limestone/70',
      },
      {
        surface: 'dark',
        status: 'completed',
        class: 'border-limestone bg-limestone text-navy',
      },
      {
        surface: 'dark',
        status: 'active',
        class: 'border-limestone bg-white/15 text-limestone ring-4 ring-white/10',
      },
      {
        surface: 'dark',
        status: 'pending',
        class: 'border-white/20 bg-navy text-limestone/50',
      },
      {
        surface: 'dark',
        status: 'error',
        class: 'border-red-400 bg-red-500 text-white',
      },
    ],
    defaultVariants: {
      surface: 'light',
      status: 'default',
    },
  }
);

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  timestamp?: string | Date;
  status?: 'default' | 'completed' | 'active' | 'pending' | 'error';
  icon?: React.ReactNode;
  content?: React.ReactNode;
  interactive?: boolean;
}

export interface TimelineProps extends VariantProps<typeof timelineVariants> {
  items: TimelineItem[];
  className?: string;
  surface?: 'light' | 'dark';
  showConnectors?: boolean;
  showTimestamps?: boolean;
  timestampPosition?: 'top' | 'bottom' | 'inline';
  onItemClick?: (item: TimelineItem, index: number) => void;
}

function getStatusIcon(status: TimelineItem['status']) {
  switch (status) {
    case 'completed':
      return <Check className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'active':
      return <CircleDot className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'pending':
      return <Clock className="h-3.5 w-3.5" aria-hidden="true" />;
    case 'error':
      return <X className="h-3.5 w-3.5" aria-hidden="true" />;
    default:
      return <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />;
  }
}

function formatTimestamp(timestamp: string | Date): string {
  if (!timestamp) return '';
  const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
  return date.toLocaleDateString('en-ZA', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Adapted Timeline component for Stardell Electrical.
 * Removes decorative pulse animations, omits timestamps unless explicitly enabled,
 * supports light/dark architectural surfaces, and optionally routes clickable steps.
 */
export function Timeline({
  items,
  className,
  variant,
  orientation = 'vertical',
  surface = 'light',
  showConnectors = true,
  showTimestamps = false,
  timestampPosition = 'top',
  onItemClick,
  ...props
}: TimelineProps) {
  const titleTone = surface === 'dark' ? 'text-limestone' : 'text-ink';
  const bodyTone = surface === 'dark' ? 'text-limestone/75' : 'text-ink-muted';

  const content = (
    <ol
      className={cn(
        timelineVariants({ variant, orientation }),
        orientation === 'horizontal' ? 'pb-3' : '',
        'list-none m-0 p-0'
      )}
    >
      {items.map((item, index) => {
        const isClickable = Boolean(onItemClick && item.interactive);
        return (
          <li
            key={item.id}
            className={cn(timelineItemVariants({ orientation }))}
            aria-current={item.status === 'active' ? 'step' : undefined}
          >
            {showConnectors && index < items.length - 1 && (
              <div
                aria-hidden="true"
                className={cn(
                  timelineConnectorVariants({
                    orientation,
                    surface,
                    status: item.status ?? 'default',
                  })
                )}
              />
            )}

            <div className="relative z-10 flex shrink-0">
              {isClickable ? (
                <button
                  type="button"
                  onClick={() => onItemClick?.(item, index)}
                  className={cn(
                    timelineIconVariants({ surface, status: item.status ?? 'default' }),
                    'cursor-pointer hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action'
                  )}
                  aria-label={`Jump to ${item.title}`}
                >
                  {item.icon || getStatusIcon(item.status)}
                </button>
              ) : (
                <div
                  className={cn(
                    timelineIconVariants({ surface, status: item.status ?? 'default' })
                  )}
                >
                  {item.icon || getStatusIcon(item.status)}
                </div>
              )}
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1 pt-0.5">
              {showTimestamps && timestampPosition === 'top' && item.timestamp && (
                <time className={cn('font-mono text-xs', bodyTone)}>
                  {formatTimestamp(item.timestamp)}
                </time>
              )}

              <div className="flex items-start justify-between gap-2">
                {isClickable ? (
                  <button
                    type="button"
                    onClick={() => onItemClick?.(item, index)}
                    className={cn(
                      'text-left font-display text-base font-medium leading-snug hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action rounded-sm',
                      titleTone
                    )}
                  >
                    {item.title}
                  </button>
                ) : (
                  <span
                    className={cn(
                      'font-display text-base sm:text-[1.0625rem] font-medium leading-snug',
                      titleTone
                    )}
                  >
                    {item.title}
                  </span>
                )}

                {showTimestamps && timestampPosition === 'inline' && item.timestamp && (
                  <time className={cn('shrink-0 font-mono text-xs', bodyTone)}>
                    {formatTimestamp(item.timestamp)}
                  </time>
                )}
              </div>

              {item.description && (
                <p className={cn('text-sm leading-relaxed', bodyTone)}>
                  {item.description}
                </p>
              )}

              {item.content && <div className="mt-2">{item.content}</div>}

              {showTimestamps && timestampPosition === 'bottom' && item.timestamp && (
                <time className={cn('font-mono text-xs', bodyTone)}>
                  {formatTimestamp(item.timestamp)}
                </time>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );

  if (orientation === 'horizontal') {
    return (
      <ScrollArea orientation="horizontal" className={cn('w-full', className)} {...props}>
        {content}
      </ScrollArea>
    );
  }

  return (
    <div className={className} {...props}>
      {content}
    </div>
  );
}
