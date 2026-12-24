import { CoverImage } from '@/components/cover-image';
import { localizedPath, type Locale } from '@/lib/locales';
import { roomRate } from './hotel-copy';
import { roomBookingPath, type roomCard } from '@/content/room-data';
import { RoomFacts } from './room-facts';
import type { hotelContent } from '@/content/hotel';
import styles from './room-book.module.css';
import hotelStyles from './hotel.module.css';

export function RoomBook({ rooms, locale, catalog }: { rooms: readonly ReturnType<typeof roomCard>[]; locale: Locale; catalog: ReturnType<typeof hotelContent>['rooms'] }) {

  return (
    <ul className={styles.grid} role="list">
      {rooms.map((room, index) => {
        const { title, description, photo } = room;
        const details = localizedPath(`/hotel/${room.slug}/`, locale);
        const halfRow = rooms.length % 3 === 2 && index >= rooms.length - 2;

        return (
          <li key={room.id}>
            <article className={`${styles.card} interactive-card`}>
              <div className={styles.cover}>
                <CoverImage src={photo.src} alt={photo.alt}
                  sizes={halfRow
                    ? '(min-width: 95rem) 43rem, (min-width: 40rem) 45vw, 92vw'
                    : '(min-width: 95rem) 28rem, (min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 92vw'} />
              </div>
              <div className={styles.copy}>
                <h3>{title}</h3>
                <RoomFacts room={room} locale={locale} />
                <p className={styles.description}>{description}</p>
                <a href={details} className={hotelStyles.textLink} aria-label={`${catalog.details} · ${title}`}>{catalog.details}</a>
                <div className={styles.booking}>
                  <strong>{roomRate(locale, room)}</strong>
                  <a href={roomBookingPath(room, locale)} className="button"
                    data-analytics="booking_click" aria-label={`${catalog.dates} · ${title}`}>{catalog.dates}</a>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
