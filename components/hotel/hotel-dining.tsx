import type { hotelContent } from '@/content/hotel';
import { readContacts } from '@/content/read';
import { DiningMenu } from '@/components/content/dining-menu';
import { PhotoGallery } from '@/components/content/photo-gallery';
import { CoverImage } from '@/components/cover-image';
import { foods } from '@/lib/content-pages';
import type { Locale } from '@/lib/locales';
import styles from './hotel.module.css';

export async function HotelDining({ locale, content }: { locale: Locale; content: ReturnType<typeof hotelContent>['dining'] }) {
  const contacts = await readContacts(locale);
  return (
    <section className={styles.section} id="dining" aria-labelledby="dining-title">
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2 id="dining-title">{content.title}</h2>
          <p>{content.description}</p>
        </div>
        <ul className={styles.diningMosaic} role="list">
          {content.cards.map(({ name, photos, copy, details }, index) => {
            const { id, phone: original } = foods[index];
            const href = id === 'buffet' ? contacts.buffetPhoneHref : contacts.phoneHref;
            const phone = id === 'buffet' ? contacts.buffetPhone : contacts.phone;
            return (
            <li key={id} id={id} className="interactive-card">
              {photos.length > 2 ? (
                <PhotoGallery locale={locale} photos={photos} rail={{ label: name }} />
              ) : photos.length > 0 && (
              <div className={photos.length === 1 ? styles.diningPhotos : `${styles.diningPhotos} ${styles.diningPhotoPair}`}>
                {photos.map(({ src, alt }) => (
                  <div className={styles.diningPhoto} key={src}>
                    <CoverImage
                      src={src}
                      alt={alt}
                      sizes={photos.length === 1
                        ? '(min-width: 40rem) 46vw, 92vw'
                        : '(min-width: 40rem) 28vw, 56vw'}
                    />
                  </div>
                ))}
              </div>
              )}
              <div className={styles.diningCopy}>
                <h3>{name}</h3>
                <p>{copy}</p>
                {id === 'lobby' && <h4 id="breakfast">{content.breakfast}</h4>}
                {details && (
                  <ul className={styles.diningDetails}>
                    {details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                )}
                <a className={`${styles.textLink} ${styles.diningPhone}`} href={href}>
                  <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-2 2a12 12 0 0 1-7-7l2-2z" />
                  </svg>
                  {href === original.href ? original.label : phone}
                </a>
                {id === 'lobby' && (
                  <div className={styles.diningActions}>
                    <DiningMenu
                      items={content.breakfastMenu}
                      id="breakfast-menu"
                      title={content.breakfastTitle}
                      locale={locale}
                    />
                  </div>
                )}
                {id === 'buffet' && (
                  <div className={styles.diningActions}>
                    <DiningMenu
                      items={content.buffetMenu}
                      id="buffet-menu"
                      title={content.buffetTitle}
                      locale={locale}
                    />
                    <DiningMenu
                      items={content.barMenu}
                      id="bar-menu"
                      title={content.barTitle}
                      locale={locale}
                    />
                  </div>
                )}
              </div>
            </li>
          );
          })}
        </ul>
      </div>
    </section>
  );
}
