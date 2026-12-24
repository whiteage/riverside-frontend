'use client';

import { useEffect, useRef } from 'react';
import { mountCertificates } from '@/lib/integrations/travelline-certificates';
import type { Locale } from '@/lib/locales';
import styles from './certificates.module.css';

export function TravelLineCertificates({ locale }: { locale: Locale }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = host.current;
    if (!container) return;
    return mountCertificates(container, locale);
  }, [locale]);

  return <div id="tl-certificates" ref={host} data-locale={locale} className={styles.host} />;
}
