'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { localizedPath, type Locale } from '@/lib/locales';
import { PhoneLink } from './phone-link';
import type { SiteContacts } from '@/content/contacts';
import type { MenuCopy } from '@/content/menu';
import styles from './shell.module.css';

export function MobileMenu({ locale, logo, language, copy, contacts }: {
  locale: Locale;
  copy: MenuCopy;
  contacts: SiteContacts;
  logo: ReactNode;
  language: ReactNode;
}) {
  const menu = useRef<HTMLDialogElement>(null);
  const menuId = useId();
  const guestsHeadingId = `${menuId}-guests`;
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 66rem)');
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches && menu.current?.open) menu.current.close();
    }
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <>
      <button type="button" className={styles.menuToggle} aria-label={copy.menu} aria-haspopup="dialog" aria-controls={menuId}
        onClick={() => menu.current?.showModal()}>
        <span className={styles.menuIcon} aria-hidden="true" />
      </button>
      <dialog id={menuId} ref={menu} className={styles.menuDialog} aria-label={copy.mainNav}
        onClose={event => event.currentTarget.querySelector('details[open]')?.removeAttribute('open')}>
        <div className={`${styles.headerInner} ${styles.headerLayout} ${styles.menuBar} container`}>
          <button type="button" className={styles.menuToggle} aria-label={copy.closeMenu} autoFocus
            onClick={() => menu.current?.close()}>
            <span className={styles.closeIcon} aria-hidden="true" />
          </button>
          {logo}
          <div className={styles.headerLanguage}>{language}</div>
        </div>

        <div className={`${styles.menuContent} container`}>
          <nav className={styles.menuPrimary} aria-label={copy.resortNav}>
            {contacts.navigation.map((href, index) => (
              <a href={localizedPath(href, locale)} key={index}>{copy['link' + index]}</a>
            ))}
          </nav>
          <nav className={styles.menuSecondary} aria-labelledby={guestsHeadingId}>
            <p className={styles.menuLabel} id={guestsHeadingId}>{copy.guests}</p>
            <a href={localizedPath(contacts.certificatesUrl, locale)}>{copy.certificates}</a>
            <a href={localizedPath(contacts.resortMapUrl, locale)}>{copy.mapTitle}</a>
            <a href={localizedPath(contacts.offersUrl, locale)}>{copy.offers}</a>
            <a href={localizedPath(contacts.faqUrl, locale)}>{copy.faq}</a>
            <a href={localizedPath(contacts.helpUrl, locale)}>{copy.help}</a>
          </nav>
          <div className={styles.menuContact}>
            <p className={styles.menuLabel}>{copy.contacts}</p>
            <address>
              <PhoneLink phone={contacts.phone} href={contacts.phoneHref} locale={locale} />
              <PhoneLink prefix={copy.hotel} phone={contacts.hotelPhone} href={contacts.hotelPhoneHref} locale={locale} />
              <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
              <a href={contacts.mapUrl}>{contacts.footerAddress}</a>
            </address>
            <a className={styles.menuDirections} href={localizedPath(contacts.contactsUrl, locale)}>{copy.mobileDirections}</a>
          </div>
        </div>

        <footer className={`${styles.menuFooter} container`}>
          <a href={localizedPath(contacts.legalUrl, locale)}>{copy.legal}</a>
          <div>
            <a href={contacts.vk}>{copy.vk}</a>
            <a href={contacts.max}>{copy.max}</a>
          </div>
        </footer>
      </dialog>
    </>
  );
}
