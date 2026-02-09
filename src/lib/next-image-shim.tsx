/**
 * Drop-in replacement for next/image that renders a plain <img>.
 * Ignores Next.js-specific props like `fill`, `priority`, `quality`, etc.
 */
import React from 'react';

type ImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  fill?: boolean;
  priority?: boolean;
  quality?: number | string;
  unoptimized?: boolean;
  placeholder?: string;
  blurDataURL?: string;
  loader?: unknown;
  sizes?: string;
};

const Image = React.forwardRef<HTMLImageElement, ImageProps>(
  ({ fill, priority, quality, unoptimized, placeholder, blurDataURL, loader, sizes, style, ...rest }, ref) => {
    const fillStyle: React.CSSProperties = fill
      ? { position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, objectFit: 'cover', ...style }
      : { ...style };

    return <img ref={ref} style={fillStyle} {...rest} />;
  },
);

Image.displayName = 'Image';

export default Image;
