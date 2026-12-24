import { useEffect, type RefObject } from 'react';

export const maximumDocumentZoom = 3;

export function clampDocumentZoom(value: number) {
  return Math.max(1, Math.min(maximumDocumentZoom, value));
}

function touchPair(touches: TouchList) {
  const first = touches[0];
  const second = touches[1];
  return {
    distance: Math.hypot(second.clientX - first.clientX, second.clientY - first.clientY),
    x: (first.clientX + second.clientX) / 2,
    y: (first.clientY + second.clientY) / 2,
  };
}

export function useDocumentGestures(
  viewport: RefObject<HTMLDivElement | null>,
  content: RefObject<HTMLElement | null>,
  zoom: number,
  onZoom: (scale: number) => void,
  onPage: (offset: number) => void,
) {
  useEffect(() => {
    const area = viewport.current;
    const page = content.current;
    if (!area || !page) return;

    let pinch: { distance: number; width: number; height: number; anchorX: number; anchorY: number; scale: number } | null = null;
    let swipe: { x: number; y: number; top: number; previous: boolean; next: boolean } | null = null;

    function start(event: TouchEvent) {
      if (!area || !page || page.hidden) return;
      if (event.touches.length === 1) {
        const touch = event.touches[0];
        swipe = {
          x: touch.clientX, y: touch.clientY, top: area.scrollTop,
          previous: area.scrollLeft < 2,
          next: area.scrollLeft + area.clientWidth >= area.scrollWidth - 2,
        };
      } else {
        swipe = null;
        if (event.touches.length !== 2 || pinch) return;
        const pair = touchPair(event.touches);
        const bounds = page.getBoundingClientRect();
        if (pair.distance < 1 || !bounds.width || !bounds.height) return;

        pinch = {
          distance: pair.distance, width: bounds.width, height: bounds.height, scale: zoom,
          anchorX: (pair.x - bounds.left) / bounds.width,
          anchorY: (pair.y - bounds.top) / bounds.height,
        };
        if (event.cancelable) event.preventDefault();
      }
    }

    function move(event: TouchEvent) {
      if (!area || !page) return;
      if (swipe && event.touches.length === 1) {
        const touch = event.touches[0];
        const dx = touch.clientX - swipe.x;
        const dy = touch.clientY - swipe.y;
        const atEdge = dx < 0 ? swipe.next : swipe.previous;
        if (atEdge && Math.abs(dx) > 8 && Math.abs(dx) > 1.5 * Math.abs(dy) && event.cancelable) event.preventDefault();
      }
      if (!pinch || event.touches.length !== 2) return;
      if (event.cancelable) event.preventDefault();
      const pair = touchPair(event.touches);
      const scale = clampDocumentZoom(zoom * pair.distance / pinch.distance);
      const factor = scale / zoom;
      pinch.scale = scale;

      page.style.width = `${pinch.width * factor}px`;
      page.style.height = `${pinch.height * factor}px`;
      const bounds = page.getBoundingClientRect();
      area.scrollLeft += bounds.left + pinch.anchorX * bounds.width - pair.x;
      area.scrollTop += bounds.top + pinch.anchorY * bounds.height - pair.y;
    }

    function finish(event: TouchEvent) {
      if (pinch) {
        if (event.touches.length >= 2 && event.type !== 'touchcancel') return;
        onZoom(pinch.scale);
        pinch = null;
      }

      const gesture = swipe;
      swipe = null;
      if (!area || !gesture || event.type === 'touchcancel' || event.touches.length) return;
      const touch = event.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - gesture.x;
      const dy = touch.clientY - gesture.y;
      const horizontal = Math.abs(dx) >= 52 && Math.abs(dx) >= 1.5 * Math.abs(dy);
      const atEdge = dx < 0 ? gesture.next : gesture.previous;
      if (horizontal && atEdge && Math.abs(area.scrollTop - gesture.top) < 12) onPage(dx < 0 ? 1 : -1);
    }

    area.addEventListener('touchstart', start, { passive: false });
    area.addEventListener('touchmove', move, { passive: false });
    area.addEventListener('touchend', finish, { passive: true });
    area.addEventListener('touchcancel', finish, { passive: true });
    return () => {
      area.removeEventListener('touchstart', start);
      area.removeEventListener('touchmove', move);
      area.removeEventListener('touchend', finish);
      area.removeEventListener('touchcancel', finish);
    };
  }, [content, onPage, onZoom, viewport, zoom]);
}
