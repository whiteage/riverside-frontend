import type { Locale } from '@/lib/locales';
import { roomGuests, roomLabels, type Room } from './hotel-copy';
import styles from './hotel.module.css';

export function RoomFacts({ room, locale }: { room: Room; locale: Locale }) {
  return (
    <div className={styles.roomFacts}>
      <span>{roomGuests(room, locale)} · {room.area} {roomLabels[locale].squareMetres}</span>
      <span>{room.beds}</span>
      <span>{room.features}</span>
    </div>
  );
}
