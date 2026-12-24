import type { hotelContent } from '@/content/hotel';
import { readContacts, readMenu } from '@/content/read';
import { localizedPath, type Locale } from '@/lib/locales';
import styles from './hotel.module.css';

export async function HotelOverview({ copy, locale }: { copy: ReturnType<typeof hotelContent>['overview']; locale: Locale }) {
  const [contacts, menu] = await Promise.all([readContacts(locale), readMenu(locale)]);
  return (
      <section className={styles.section} aria-labelledby="hotel-overview-title">
        <div className="container">
          <div className={styles.hotelOverview}>
            <div>
              <h2 id="hotel-overview-title">{copy.overview}</h2>
              <div className={styles.actions}>
                <a className={styles.textLink} href={localizedPath(contacts.certificatesUrl, locale)}>{menu.certificates}</a>
              </div>
            </div>
            <p>{copy.overviewDescription}</p>
          </div>
          {copy.advantages.length > 0 && <ul className={styles.hotelAdvantages} role="list">
            {copy.advantages.map(({ id, title, note, href }) => (
              <li key={id}>
                <strong>{href ? <a className={styles.textLink} href={localizedPath(href, locale)}>{title}</a> : title}</strong>
                {note && <span>{note}</span>}
              </li>
            ))}
          </ul>}
        </div>
      </section>
  );
}
