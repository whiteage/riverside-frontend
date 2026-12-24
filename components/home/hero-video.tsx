'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './home.module.css';

type Connection = EventTarget & { saveData?: boolean };
const portraitMedia = '(max-width: 759px) and (max-aspect-ratio: 3/4)';

export function HeroVideo({ src, compactSrc, portraitSrc }: { src: string; compactSrc?: string; portraitSrc?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const motion = '(prefers-reduced-motion: no-preference)';
    const preference = window.matchMedia(compactSrc ? motion : `(min-width: 760px) and ${motion}`);
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    const update = () => setEnabled(preference.matches && !connection?.saveData);
    update();
    preference.addEventListener('change', update);
    connection?.addEventListener('change', update);
    return () => {
      preference.removeEventListener('change', update);
      connection?.removeEventListener('change', update);
    };
  }, [compactSrc]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    let frame: number | undefined;
    const portrait = portraitSrc ? window.matchMedia(portraitMedia) : null;
    const clearFrame = () => {
      if (frame !== undefined) element.cancelVideoFrameCallback(frame);
      frame = undefined;
    };
    const reveal = () => { frame = undefined; element.dataset.playing = 'true'; };
    const reselectSource = () => {
      // Browsers evaluate video source media queries when loading the video, not on rotation.
      const time = element.currentTime;
      clearFrame();
      delete element.dataset.playing;
      element.removeAttribute('src');
      element.load();
      element.currentTime = time;
    };
    const onPlaying = () => {
      if (element.dataset.playing || frame !== undefined) return;
      if (typeof element.requestVideoFrameCallback === 'function') {
        frame = element.requestVideoFrameCallback(reveal);
      } else {
        reveal();
      }
    };
    const playWhenVisible = () => {
      if (document.visibilityState === 'visible' && element.paused) {
        void element.play().catch(() => { /* Autoplay can be disabled; keep the poster. */ });
      } else if (document.hidden) {
        element.pause();
      }
    };
    element.muted = true;
    portrait?.addEventListener('change', reselectSource);
    element.addEventListener('playing', onPlaying);
    document.addEventListener('visibilitychange', playWhenVisible);
    window.addEventListener('pageshow', playWhenVisible);
    if (!element.paused && element.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) onPlaying();
    playWhenVisible();
    return () => {
      clearFrame();
      portrait?.removeEventListener('change', reselectSource);
      element.removeEventListener('playing', onPlaying);
      document.removeEventListener('visibilitychange', playWhenVisible);
      window.removeEventListener('pageshow', playWhenVisible);
    };
  }, [enabled, src, compactSrc, portraitSrc]);

  if (!enabled) return null;

  return (
    <video
      key={src}
      ref={video}
      className={styles.heroVideo}
      muted loop playsInline autoPlay
      aria-hidden="true"
      onError={(event) => {
        const element = event.currentTarget;
        if (event.target !== element) return;
        if (compactSrc && element.currentSrc !== new URL(compactSrc, window.location.href).href && !element.hasAttribute('src')) {
          element.src = compactSrc;
        } else {
          delete element.dataset.playing;
        }
      }}
    >
      {portraitSrc && <source media={portraitMedia} src={portraitSrc} type="video/mp4" />}
      {compactSrc && <source media="(max-width: 759px)" src={compactSrc} type='video/webm; codecs="vp9"' />}
      <source src={src} type="video/mp4" />
      {compactSrc && <source src={compactSrc} type='video/webm; codecs="vp9"' />}
    </video>
  );
}
