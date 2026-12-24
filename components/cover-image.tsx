import Image, { type ImageProps } from 'next/image';
import dimensions from '@/data/photo-dimensions.json';

export function photoDimensions(src: string): { width: number; height: number } | undefined {
  const size = dimensions[src as keyof typeof dimensions];
  return size && { width: size[0], height: size[1] };
}

// A full-height cover can be scaled by its height on portrait screens.
export function heroImageSizes(src: string) {
  const size = photoDimensions(src);
  if (!size) return '100vw';
  const heightInViewportUnits = Math.ceil(100 * size.width / size.height);
  return `min(${size.width}px, max(100vw, ${heightInViewportUnits}svh))`;
}

type CoverImageProps = Omit<ImageProps, 'src' | 'width' | 'height' | 'fill'> & { src: string };

export function CoverImage({ style, ...props }: CoverImageProps) {
  const size = photoDimensions(props.src);
  return size ? (
    <Image title={props.alt} {...props} {...size} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', ...style }} />
  ) : <Image title={props.alt} {...props} fill style={style} />;
}
