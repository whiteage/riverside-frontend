import type { CSSProperties } from 'react';
import type { EventQuote } from '@/lib/event-quote';
import styles from './content.module.css';

const markers = { theatre: 24, classroom: 9, round: 10, buffet: 6 };

export function SeatingDiagram({ layout }: { layout: NonNullable<EventQuote['seating']> }) {
  return (
    <span className={`${styles.seatingDiagram} ${styles[layout]}`} aria-hidden="true">
      {Array.from({ length: markers[layout] }, (_, index) => (
        <span key={index} style={{ '--seat-angle': `${index * 36}deg` } as CSSProperties} />
      ))}
    </span>
  );
}
