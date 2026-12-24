'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Locale } from '@/lib/locales';
import styles from './shell.module.css';

const labels = {
  ru: { copy: 'Скопировать номер', copied: 'Номер скопирован', manual: 'Скопируйте номер' },
  en: { copy: 'Copy phone number', copied: 'Number copied', manual: 'Copy this number' },
  de: { copy: 'Telefonnummer kopieren', copied: 'Nummer kopiert', manual: 'Kopieren Sie diese Nummer' },
  zh: { copy: '复制电话号码', copied: '号码已复制', manual: '请复制此号码' },
};

function shouldDial() {
  return /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)
    || window.matchMedia('(pointer: coarse) and (hover: none)').matches;
}

export function PhoneLink({ phone, href, locale, prefix, className, children }: {
  phone: string; href: string; locale: Locale; prefix?: string; className?: string; children?: ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const copy = labels[locale];
  const number = prefix ? prefix + ' ' + phone : phone;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <a className={`${styles.phoneLink} ${className ?? ''}`} href={href} aria-label={number}
      onClick={async (event) => {
        if (shouldDial() || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        try {
          await navigator.clipboard.writeText(phone);
          setCopied(true);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setCopied(false), 2000);
        } catch {
          window.prompt(copy.manual, phone);
        }
      }}>
      {children}
      <span className={styles.phoneNumber}>{number}</span>
      <span className={styles.phoneHint} role="status" data-copy={copy.copy} data-copied={copied}>
        {copied && copy.copied}
      </span>
    </a>
  );
}
