import type { roomContent } from '@/content/hotel';
import { localizedPath, type Locale } from '@/lib/locales';
import styles from './hotel.module.css';

export function RoomStay({ copy, locale = 'ru' }: { copy: ReturnType<typeof roomContent>['stay']; locale?: Locale }) {
  const label = (title: string, href: string) =>
    href ? <a className={styles.textLink} href={localizedPath(href, locale)}>{title}</a> : title;
  return (
    <section className={styles.section} aria-labelledby="room-stay-title">
      <div className="container">
        <div className={styles.sectionHeader}><h2 id="room-stay-title">{copy.heading}</h2></div>
        <div className={styles.stayGrid}>
          <dl className={styles.stayList}>
            {copy.services.map(({ id, title, note, href }) => (
              <div key={id}><dt>{label(title, href)}</dt><dd>{note}</dd></div>
            ))}
          </dl>
          <aside className={styles.stayBenefits} aria-labelledby="guest-benefits-title">
            <h3 id="guest-benefits-title">{copy.benefits}</h3>
            {copy.offers.length > 0 && <ul>
              {copy.offers.map(({ id, title, note, href }) => (
                <li key={id}>
                  <strong>{label(title, href)}</strong>
                  {note && <p>{note}</p>}
                </li>
              ))}
            </ul>}
            <div className={styles.stayNote}>
              <strong>{copy.beach}</strong>
              <p>{copy.beachNote}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
