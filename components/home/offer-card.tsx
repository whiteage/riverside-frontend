import { getImageProps } from 'next/image';
import { CoverImage } from '@/components/cover-image';
import type { PromoCard } from '@/content/offer-data';
import { localizedPath, type Locale } from '@/lib/locales';
import styles from './home.module.css';

export function OfferCard({ href: path, offer, locale, details, sizes }: {
  offer: PromoCard;
  href: string;
  details: string;
  locale: Locale;
  sizes: string;
}) {
  const { title, photo, mobile } = offer;
  const href = localizedPath(path, locale);
  const image = <CoverImage src={photo.src} alt={photo.alt} sizes={sizes} />;
  const mobileImage = mobile && getImageProps({ src: mobile.src, alt: mobile.alt, fill: true, sizes }).props;

  return (
    <article className={`${styles.photoCard} ${styles.featuredOfferCard} interactive-card`}>
      <a href={href} aria-label={title} className={`${styles.cardCover} ${styles.featuredOfferCover}`}>
        {mobileImage ? (
          <picture className={styles.homeOfferPicture}>
            <source media="(width < 44rem)" sizes={sizes} srcSet={mobileImage.srcSet ?? mobileImage.src} />
            {image}
          </picture>
        ) : image}
        <h3>{title}</h3>
      </a>
      <div className={styles.cardCopy}>
        <p className={styles.cardFact}>{offer.label}</p>
        <p>{offer.summary}</p>
        <a href={href} className={styles.cardAction} aria-label={`${details} · ${title}`}>{details}</a>
      </div>
    </article>
  );
}
