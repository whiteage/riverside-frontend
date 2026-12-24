'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './shell.module.css';

export function HeaderFrame({ children, lang }: { children: ReactNode; lang: string }) {
  const [atTop, setAtTop] = useState(true);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    function updatePosition() {
      setAtTop(window.scrollY < 24);
    }

    // Capture link activation before following the link.
    function closeMenus(event: MouseEvent) {
      if (event.button > 1 || !(event.target instanceof Element) || !event.target.closest('a[href]')) return;
      header.current?.querySelectorAll('details[open]').forEach(menu => menu.removeAttribute('open'));
      header.current?.querySelector<HTMLDialogElement>('dialog[open]')?.close();
    }

    updatePosition();
    window.addEventListener('scroll', updatePosition, { passive: true });
    document.addEventListener('click', closeMenus, true);
    document.addEventListener('auxclick', closeMenus, true);
    return () => {
      window.removeEventListener('scroll', updatePosition);
      document.removeEventListener('click', closeMenus, true);
      document.removeEventListener('auxclick', closeMenus, true);
    };
  }, []);

  return <header ref={header} className={styles.header} data-at-top={atTop} lang={lang}>{children}</header>;
}
