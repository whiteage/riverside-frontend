'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { CoverImage, photoDimensions } from '@/components/cover-image';
import { ScrollRail } from '@/components/home/scroll-rail';
import type { Locale } from '@/lib/locales';
import styles from './content.module.css';

type Photo = { src: string; alt: string; title?: string; thumbnailPosition?: string };

const labels = {
  ru: {
    open: 'Открыть фотографию', dialog: 'Просмотр фотографий',
    of: 'из', close: 'Закрыть фотографию', previous: 'Предыдущая фотография', next: 'Следующая фотография',
  },
  en: {
    open: 'Open photo', dialog: 'Photo viewer',
    of: 'of', close: 'Close photo', previous: 'Previous photo', next: 'Next photo',
  },
  de: {
    open: 'Foto öffnen', dialog: 'Fotoansicht',
    of: 'von', close: 'Foto schließen', previous: 'Vorheriges Foto', next: 'Nächstes Foto',
  },
  zh: {
    open: '打开照片', dialog: '浏览照片',
    of: '/', close: '关闭照片', previous: '上一张照片', next: '下一张照片',
  },
};

export function PhotoGallery({ photos, locale = 'ru', rail, showCaptions = true }: {
  photos: Photo[];
  locale?: Locale;
  rail?: { label: string; sizes?: string };
  showCaptions?: boolean;
}) {
  const copy = labels[locale];
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const active = selected === null ? undefined : photos[selected];
  const activeSize = active && photoDimensions(active.src);
  const imageSizes = rail?.sizes ?? (rail
    ? '(max-width: 51.99rem) 92vw, (max-width: 95rem) 44vw, 41rem'
    : '(max-width: 520px) 47vw, (max-width: 850px) 31vw, 22vw');

  useEffect(() => {
    if (active && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [active]);

  function move(offset: number) {
    setSelected((current) => current === null ? current : (current + offset + photos.length) % photos.length);
  }

  const Frame = showCaptions ? 'figure' : 'div';
  const thumbnails = photos.map((photo, index) => {
    return (
      <Frame key={photo.src} className={styles.photoFigure}>
        <button
          className={rail ? `${styles.galleryTrigger} ${styles.carouselPhoto}` : styles.galleryTrigger}
          type="button"
          aria-label={`${copy.open} ${index + 1}. ${photo.alt}`}
          onClick={(event) => {
            trigger.current = event.currentTarget;
            setSelected(index);
          }}
        >
          <CoverImage src={photo.src} alt={photo.alt} title={photo.title ?? photo.alt} sizes={imageSizes} style={{ objectPosition: photo.thumbnailPosition }} />
        </button>
        {showCaptions && <figcaption>{photo.title ?? photo.alt}</figcaption>}
      </Frame>
    );
  });

  return (
    <>
      {rail ? (
        <ScrollRail label={rail.label} variant="photo" arrows={copy}>
          {thumbnails}
        </ScrollRail>
      ) : (
        <div className={styles.photoGrid}>
          {thumbnails}
        </div>
      )}
      <dialog
        ref={dialog}
        aria-label={copy.dialog}
        className={styles.lightbox}
        onClose={() => {
          setSelected(null);
          trigger.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}
      >
        {active && selected !== null && (
          <div className={styles.lightboxContent}>
            <div className={styles.lightboxBar}>
              <p aria-live="polite">{selected + 1} {copy.of} {photos.length}</p>
              <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label={copy.close}>×</button>
            </div>
            <Image src={active.src} alt={active.alt} title={active.title ?? active.alt} {...(activeSize ?? { width: 1200, height: 800 })} sizes="90vw" className={styles.lightboxImage} />
            <div className={styles.lightboxBar}>
              {photos.length > 1 && <button type="button" aria-label={copy.previous} onClick={() => move(-1)}>←</button>}
              {showCaptions && <p className={styles.lightboxCaption} aria-live="polite">{active.title ?? active.alt}</p>}
              {photos.length > 1 && <button type="button" aria-label={copy.next} onClick={() => move(1)}>→</button>}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
