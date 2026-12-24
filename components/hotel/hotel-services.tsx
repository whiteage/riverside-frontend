import { CoverImage } from '@/components/cover-image';
import { readContacts } from '@/content/read';
import { localizedPath, type Locale } from '@/lib/locales';
import type { hotelContent } from '@/content/hotel';
import styles from './hotel.module.css';

// Landscape photos cover the full height of the adjacent copy on desktop.
const wellnessPhotoSizes = '(min-width: 95rem) 36rem, (min-width: 58rem) 50rem, (min-width: 40rem) 46vw, 92vw';

export async function HotelServices({ locale, copy }: { locale: Locale; copy: ReturnType<typeof hotelContent>['services'] }) {
  const contacts = await readContacts(locale);
  const cards = [
    { id: 'beach', href: localizedPath(contacts.beachUrl, locale), content: copy.beach },
    { id: 'summer-cafe', href: '#lobby', content: copy.cafe },
    { id: 'spa', href: contacts.hotelPhoneHref, content: [copy.spa.title, copy.spa.description] },
    { id: 'bath', href: contacts.bathWebsite, content: copy.bath },
  ] as const;

  return (
    <section className={styles.section} id="wellness" aria-labelledby="hotel-wellness-title">
      <div className="container">
        <h2 id="hotel-wellness-title">{copy.wellness}</h2>
        <div className={styles.wellnessGrid}>
          {cards.map(({ id, href, content: [title, description] }) => {
            const isSpa = id === 'spa';
            return (
              <a
                key={id}
                id={`hotel-${id}`}
                href={href}
                className={`${styles.wellnessCard} interactive-card`}
              >
                <div className={styles.wellnessPhoto}>
                  <CoverImage src={copy.photos[id].src} alt={copy.photos[id].alt} sizes={wellnessPhotoSizes} />
                </div>
                <div className={styles.wellnessCopy}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  {isSpa && (
                    <>
                      <ul>
                        {copy.spa.features.map((feature) => <li key={feature}>{feature}</li>)}
                      </ul>
                      <p>{copy.spa.massage}</p>
                      <p id="hotel-wellness-spa-booking">
                        {copy.spa.booking}{' '}
                        <span className={styles.textLink}>{contacts.hotelPhone}</span>
                      </p>
                    </>
                  )}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
