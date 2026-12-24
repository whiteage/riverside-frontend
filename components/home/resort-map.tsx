'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import type { mapContent } from '@/content/map';
import { homeMapCopy } from '@/lib/home-map-copy';
import type { Locale } from '@/lib/locales';
import mapStyles from './resort-map.module.css';

type Locations = ReturnType<typeof mapContent>['directory']['locations'];

export function ResortMap({ locale, liveLocations }: { locale: Locale; liveLocations?: Locations }) {
  const copy = homeMapCopy[locale];
  const frameUrl = '/resort-map/index.html?embed=detailed&lang=' + locale + (liveLocations ? '&preview=1' : '');
  const iframe = useRef<HTMLIFrameElement>(null);
  const frameSlot = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!liveLocations) return;
    function update() {
      iframe.current?.contentWindow?.postMessage({ type: 'riverside:map-content', locations: liveLocations }, window.location.origin);
    }
    function ready(event: MessageEvent) {
      if (event.source === iframe.current?.contentWindow && event.origin === window.location.origin &&
          event.data?.type === 'riverside:map-ready') update();
    }
    window.addEventListener('message', ready);
    update();
    return () => window.removeEventListener('message', ready);
  }, [liveLocations]);

  function measure() {
    iframe.current?.contentWindow?.postMessage({ type: 'riverside:map-measure' }, window.location.origin);
  }

  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== iframe.current?.contentWindow) return;
      const data = event.data;
      if (data?.type === 'riverside:map-height' && Number.isFinite(data.height) && data.height > 64 && data.height < 8000) {
        setHeight(Math.ceil(data.height));
      }
      if (data?.type === 'riverside:map-detail' && typeof data.open === 'boolean') {
        setExpanded(data.open);
        const url = new URL(window.location.href);
        const params = new URLSearchParams(url.hash.slice(1));
        if (typeof data.place === 'string') params.set('place', data.place);
        else if (params.has('place')) params.delete('place');
        else return;
        url.hash = params.toString();
        if (url.hash !== window.location.hash) window.history.replaceState(window.history.state, '', url);
      }
    }
    window.addEventListener('message', receive);
    measure();
    return () => window.removeEventListener('message', receive);
  }, [locale]);

  useLayoutEffect(() => {
    if (!expanded || !frameSlot.current) return;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    const slot = frameSlot.current;
    const top = window.scrollY;
    root.style.overflow = 'hidden';
    const disabled: HTMLElement[] = [];
    let branch: HTMLElement = slot;
    while (branch.parentElement && branch !== document.body) {
      for (const sibling of Array.from(branch.parentElement.children)) {
        if (sibling !== branch && sibling instanceof HTMLElement && !sibling.inert) {
          sibling.inert = true;
          disabled.push(sibling);
        }
      }
      branch = branch.parentElement;
    }
    return () => {
      root.style.overflow = overflow;
      for (const element of disabled) element.inert = false;
      // WebKit can reset the parent scroll position on iframe history.back().
      if (slot.isConnected && window.scrollY !== top) window.scrollTo({ top, behavior: 'instant' });
      measure();
    };
  }, [expanded]);

  return (
    <div className={mapStyles.section} data-map-expanded={expanded || undefined}>
      <div className={mapStyles.slot} ref={frameSlot} style={height ? { '--map-height': height + 'px' } as CSSProperties : undefined}>
        <iframe ref={iframe} src={frameUrl} title={copy.pageTitle} className={mapStyles.frame}
          data-expanded={expanded || undefined} onLoad={measure} allow="fullscreen" allowFullScreen />
      </div>
    </div>
  );
}
