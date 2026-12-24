import type { ReactNode } from 'react';
import { CoverImage, heroImageSizes } from '@/components/cover-image';
import { HeroSlideshow } from './hero-slideshow';
import { HeroVideo } from './hero-video';
import styles from './home.module.css';

type HeroProps = {
  className?: string;
  centered?: boolean;
  eyebrow: string;
  title: ReactNode;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  description?: ReactNode;
  children?: ReactNode;
  video?: string;
  compactVideo?: string;
  portraitVideo?: string;
  slideshow?: readonly string[];
  slideshowAlts?: readonly string[];
};

export function Hero({ className, centered, eyebrow, title, image, imageAlt, imagePosition, description, children, video, compactVideo, portraitVideo, slideshow, slideshowAlts = [] }: HeroProps) {
  return (
    <section className={className ? `${styles.hero} ${className}` : styles.hero} data-hero={video ? 'video' : 'photo'} data-centered={centered}>
      {slideshow?.length ? (
        <HeroSlideshow images={[image, ...slideshow]} alts={[imageAlt, ...slideshowAlts]} imagePosition={imagePosition} />
      ) : (
        <div className={styles.heroMedia}>
          <CoverImage src={image} alt={imageAlt} sizes={heroImageSizes(image)} preload className={styles.heroPoster} style={{ objectPosition: imagePosition }} />
        </div>
      )}
      {video && <HeroVideo src={video} compactSrc={compactVideo} portraitSrc={portraitVideo} />}
      <div className={styles.heroShade} />
      <div className={`container ${styles.heroContent}`}>
        <p className={styles.heroEyebrow}>{eyebrow}</p>
        <h1>{title}</h1>
        {description && <p className={styles.heroCaption}>{description}</p>}
        {children && <div className={styles.heroActions}>{children}</div>}
      </div>
    </section>
  );
}
