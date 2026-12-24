'use client';

import { useEffect, useRef, useState } from 'react';
import { CoverImage, heroImageSizes } from '@/components/cover-image';
import styles from './home.module.css';

const slideInterval = 2500;

export function HeroSlideshow({ images, alts, imagePosition }: { images: readonly string[]; alts: readonly string[]; imagePosition?: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const loaded = useRef(new Set<number>());

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timer = window.setInterval(() => {
      if (reducedMotion.matches || document.hidden) return;

      setActiveIndex((current) => {
        for (let offset = 1; offset < images.length; offset++) {
          const next = (current + offset) % images.length;
          if (loaded.current.has(next)) return next;
        }
        return current;
      });
    }, slideInterval);
    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <div className={`${styles.heroMedia} ${styles.heroSlideshow}`}>
      {images.map((src, index) => (
        <CoverImage
          key={src}
          src={src}
          alt={alts[index] || alts[0]}
          aria-hidden={index !== activeIndex || undefined}
          sizes={heroImageSizes(src)}
          loading="eager"
          fetchPriority={index === 0 ? 'high' : 'low'}
          className={`${styles.heroPoster} ${styles.heroSlide}`}
          data-active={index === activeIndex}
          style={index === 0 && imagePosition ? { objectPosition: imagePosition } : undefined}
          onLoad={() => { loaded.current.add(index); }}
        />
      ))}
    </div>
  );
}
