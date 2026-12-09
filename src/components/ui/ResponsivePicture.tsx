import * as React from 'react';
import type { ImageAsset } from '@/data/services';
import { cn } from '@/lib/utils';

interface ResponsivePictureProps {
  asset: ImageAsset;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export function ResponsivePicture({
  asset,
  className,
  imgClassName,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  width = 1400,
  height = 1050,
}: ResponsivePictureProps) {
  const srcSet = asset.webpMd
    ? `${asset.webpMd} 800w, ${asset.webp} 1400w`
    : asset.webp;

  return (
    <picture className={cn('block', className)}>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <img
        src={asset.jpg}
        alt={asset.alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        {...{ fetchpriority: priority ? 'high' : undefined }}
        className={cn('block h-full w-full object-cover', imgClassName)}
      />
    </picture>
  );
}
