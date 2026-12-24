'use client';

import Image from 'next/image';
import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { beachChairs, type BeachAvailability } from '@/lib/beach-booking';
import { beachBookingCopy } from './beach-booking-copy';
import styles from './beach-booking.module.css';

const crop = { x: 800, y: 440, width: 2880, height: 1620 };
const zoomLevels = [0, 1, 1.3, 1.65];
const mapStates = ['free', 'selected', 'held', 'booked'] as const;

type Props = {
  copy: (typeof beachBookingCopy)['ru'];
  availability: BeachAvailability | undefined;
  selected: string[];
  onSelect: (id: string) => void;
};

export function BeachMap({ copy, availability, selected, onSelect }: Props) {
  const [level, setLevel] = useState(1);
  const [byNumber, setByNumber] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const center = useRef<{ x: number; y: number } | null>({ x: .48, y: .32 });
  const pan = useRef<{ id: number; x: number; y: number; left: number; top: number } | null>(null);

  useLayoutEffect(() => {
    const area = viewport.current;
    if (!area || !center.current) return;
    function centerMap() {
      if (!area || !area.clientWidth || !center.current) return;
      area.scrollLeft = center.current.x * area.scrollWidth - area.clientWidth / 2;
      area.scrollTop = center.current.y * area.scrollHeight - area.clientHeight / 2;
      center.current = null;
    }

    centerMap();
    if (!center.current) return;
    // The dialog can still be closed while its children run layout effects.
    const observer = new ResizeObserver(centerMap);
    observer.observe(area);
    return () => observer.disconnect();
  }, [level]);

  function zoom(offset: number) {
    const area = viewport.current;
    if (!area) return;
    center.current = {
      x: (area.scrollLeft + area.clientWidth / 2) / area.scrollWidth,
      y: (area.scrollTop + area.clientHeight / 2) / area.scrollHeight,
    };
    setLevel((current) => Math.max(0, Math.min(zoomLevels.length - 1, current + offset)));
  }

  function startPan(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || event.button !== 0 || (event.target as Element).closest('button')) return;
    const area = event.currentTarget;
    pan.current = { id: event.pointerId, x: event.clientX, y: event.clientY, left: area.scrollLeft, top: area.scrollTop };
    area.setPointerCapture(event.pointerId);
    area.dataset.panning = '';
  }

  function movePan(event: PointerEvent<HTMLDivElement>) {
    const start = pan.current;
    if (start?.id !== event.pointerId) return;
    event.currentTarget.scrollLeft = start.left + start.x - event.clientX;
    event.currentTarget.scrollTop = start.top + start.y - event.clientY;
  }

  function stopPan(event: PointerEvent<HTMLDivElement>) {
    if (pan.current?.id !== event.pointerId) return;
    pan.current = null;
    delete event.currentTarget.dataset.panning;
  }

  const scale = zoomLevels[level];
  const chairs = beachChairs.map((chair) => {
    const occupied = availability?.chairs[chair.id];
    const state = occupied ?? (selected.includes(chair.id) ? 'selected' : availability && 'free');
    const label = `${copy.seat} ${chair.id} · ${copy[chair.category]}`;
    return {
      ...chair, state,
      label: state ? `${label} · ${copy.states[state]}` : label,
      disabled: Boolean(occupied),
    };
  });

  return (
    <div className={styles.map}>
      <div className={styles.mapToolbar}>
        <div className={styles.mapViews} role="group" aria-label={copy.mapTitle}>
          <button type="button" aria-pressed={!byNumber} onClick={() => setByNumber(false)}>{copy.chooseOnMap}</button>
          <button type="button" aria-pressed={byNumber} onClick={() => setByNumber(true)}>{copy.chooseByNumber}</button>
        </div>
        <div className={styles.zoom} hidden={byNumber}>
          <button type="button" aria-label={copy.zoomOut} disabled={level === 0} onClick={() => zoom(-1)}>−</button>
          <button type="button" aria-label={copy.zoomIn} disabled={level === zoomLevels.length - 1} onClick={() => zoom(1)}>+</button>
        </div>
      </div>
      {!byNumber && <p className={styles.mapHelp}>{copy.mapHelp}</p>}
      <div
        ref={viewport}
        className={styles.viewport}
        hidden={byNumber}
        role="region"
        aria-label={copy.mapTitle}
        tabIndex={0}
        onPointerDown={startPan}
        onPointerMove={movePan}
        onPointerUp={stopPan}
        onPointerCancel={stopPan}
        onLostPointerCapture={stopPan}
      >
        <div
          className={styles.mapStage}
          data-overview={scale === 0 || undefined}
          style={scale ? { width: `${scale * 100}%`, minWidth: `${scale * 1640}px` } : undefined}
        >
          <Image unoptimized src="/media/beach/booking-map-detail.webp" width={1920} height={1080} alt={copy.mapImage} title={copy.mapImage} draggable={false} />
          {chairs.map((chair) => (
            <button
              key={chair.id}
              type="button"
              className={styles.chair}
              data-state={chair.state}
              data-category={chair.category}
              aria-label={chair.label}
              aria-pressed={chair.state === 'selected'}
              title={chair.label}
              style={{
                left: `${(chair.x - crop.x) / crop.width * 100}%`,
                top: `${(chair.y - crop.y) / crop.height * 100}%`,
                width: `${2 * Math.max(chair.radius, 25) / crop.width * 100}%`,
              }}
              disabled={chair.disabled}
              onClick={() => onSelect(chair.id)}
            >
              {chair.id}
            </button>
          ))}
        </div>
      </div>
      <ul className={styles.legend}>
        {mapStates.filter((state) => availability || state === 'selected').map((state) => (
          <li key={state}><span data-state={state} />{copy.states[state]}</li>
        ))}
      </ul>
      {byNumber && (
        <div className={styles.seatChoices}>
          {chairs.map((chair) => (
            <button type="button" key={chair.id} data-state={chair.state} aria-label={chair.label}
              aria-pressed={chair.state === 'selected'} disabled={chair.disabled} onClick={() => onSelect(chair.id)}>
              {chair.id}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
