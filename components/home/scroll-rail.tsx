'use client';

import { Children, useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import styles from './home.module.css';

type Drag = { pointerId: number; x: number; y: number; scrollLeft: number; active: boolean };

const variants = { offers: styles.offerRail, photo: styles.photoRail };

function cardStep(element: HTMLDivElement) {
  const width = element.firstElementChild?.getBoundingClientRect().width ?? 0;
  const gap = Number.parseFloat(window.getComputedStyle(element).columnGap) || 0;
  return width ? width + gap : 0;
}

function scrollBehavior() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
}

function sliderPosition(element: HTMLDivElement) {
  const max = Math.max(0, element.scrollWidth - element.clientWidth);
  return { left: Math.min(max, Math.max(0, element.scrollLeft)), max };
}

function snapToCard(element: HTMLDivElement) {
  const step = cardStep(element);
  if (!step) return;
  const { left, max } = sliderPosition(element);
  const nearest = Math.round(left / step) * step;
  element.scrollTo({ left: max - left < Math.abs(nearest - left) ? max : nearest, behavior: scrollBehavior() });
}

export function ScrollRail({ children, label, variant, arrows }: {
  children: ReactNode;
  label: string;
  variant: keyof typeof variants;
  arrows: { previous: string; next: string };
}) {
  const rail = useRef<HTMLDivElement>(null);
  const railId = useId();
  const [slider, setSlider] = useState({ left: 0, max: 0 });
  const [first, setFirst] = useState(0);
  const offers = variant === 'offers' ? Children.toArray(children) : [];
  // When all three offers fit, rotate the actual cards without duplicate links.
  const rotate = offers.length === 3 && slider.max <= 1;
  const drag = useRef<Drag | null>(null);
  const skipClick = useRef(false);

  useEffect(() => {
    const element = rail.current;
    if (!element) return;

    const sync = () => {
      const next = sliderPosition(element);
      setSlider((current) => current.left === next.left && current.max === next.max ? current : next);
    };
    const size = new ResizeObserver(sync);
    size.observe(element);
    element.addEventListener('scroll', sync, { passive: true });
    sync();

    return () => {
      size.disconnect();
      element.removeEventListener('scroll', sync);
    };
  }, [children]);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    skipClick.current = false;
    const element = event.currentTarget;
    if (event.pointerType !== 'mouse' || event.button !== 0 || element.scrollWidth <= element.clientWidth) return;
    drag.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      scrollLeft: element.scrollLeft,
      active: false,
    };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const movement = drag.current;
    if (!movement || movement.pointerId !== event.pointerId) return;

    const distance = event.clientX - movement.x;
    const element = event.currentTarget;
    if (!movement.active) {
      if (Math.abs(distance) < 6 || Math.abs(distance) <= Math.abs(event.clientY - movement.y)) return;
      movement.active = true;
      skipClick.current = true;
      element.dataset.dragging = '';
      element.setPointerCapture(event.pointerId);
    }

    event.preventDefault();
    element.scrollLeft = movement.scrollLeft - distance;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const movement = drag.current;
    if (!movement || movement.pointerId !== event.pointerId) return;
    drag.current = null;
    if (!movement.active) return;

    const element = event.currentTarget;
    delete element.dataset.dragging;
    snapToCard(element);
  }

  function startSlide(event: PointerEvent<HTMLInputElement>) {
    const element = rail.current;
    if (!element || event.button !== 0) return;
    element.dataset.sliding = '';
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function endSlide() {
    const element = rail.current;
    if (!element?.hasAttribute('data-sliding')) return;
    delete element.dataset.sliding;
    snapToCard(element);
  }

  function moveOne(direction: number) {
    const element = rail.current;
    if (!element) return;
    if (rotate) {
      setFirst(index => (index + direction + offers.length) % offers.length);
      if (scrollBehavior() === 'smooth') {
        for (const card of element.children) {
          card.animate([{ translate: `${direction * 12}% 0`, opacity: .6 }, { translate: '0 0', opacity: 1 }],
            { duration: 230, easing: 'ease-out' });
        }
      }
      return;
    }
    element.scrollBy({ left: cardStep(element) * direction, behavior: scrollBehavior() });
  }

  function slideByKey(event: KeyboardEvent<HTMLInputElement>) {
    const forward = event.key === 'ArrowRight' || event.key === 'ArrowUp';
    const backward = event.key === 'ArrowLeft' || event.key === 'ArrowDown';
    if (!forward && !backward) return;
    event.preventDefault();
    moveOne(forward ? 1 : -1);
  }

  function preventDragClick(event: MouseEvent<HTMLDivElement>) {
    if (!skipClick.current || event.detail === 0) return;
    skipClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  const sliderControl = slider.max > 1 && (
    <input
      className={styles.railSlider}
      type="range"
      min={0}
      max={slider.max}
      value={slider.left}
      step="any"
      aria-label={label}
      aria-controls={railId}
      onPointerDown={startSlide}
      onPointerUp={endSlide}
      onPointerCancel={endSlide}
      onLostPointerCapture={endSlide}
      onKeyDown={slideByKey}
      onChange={(event) => {
        const element = rail.current;
        if (element) element.scrollTo({
          left: event.currentTarget.valueAsNumber,
          behavior: element.hasAttribute('data-sliding') ? 'instant' : scrollBehavior(),
        });
      }}
    />
  );

  return (
    <>
      <div
        className={`${styles.rail} ${variants[variant]}`}
        id={railId}
        ref={rail}
        tabIndex={slider.max > 1 ? 0 : undefined}
        data-scrollable={slider.max > 1 || undefined}
        role="region"
        aria-label={label}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onPointerLeave={() => { if (!drag.current?.active) drag.current = null; }}
        onClickCapture={preventDragClick}
        onDragStart={(event) => event.preventDefault()}
      >
        {rotate ? [...offers.slice(first), ...offers.slice(0, first)] : children}
      </div>
      {(rotate || sliderControl) && (
        <div className={styles.photoRailControls}>
          <button type="button" aria-label={arrows.previous} aria-controls={railId} aria-disabled={!rotate && slider.left <= 1}
            onClick={() => moveOne(-1)}>←</button>
          {sliderControl}
          <button type="button" aria-label={arrows.next} aria-controls={railId} aria-disabled={!rotate && slider.left >= slider.max - 1}
            onClick={() => moveOne(1)}>→</button>
        </div>
      )}
    </>
  );
}
