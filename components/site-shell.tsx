'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import type { SiteContacts } from '@/content/contacts';
import type { MenuCopy } from '@/content/menu';
import { languageNames, locales, localizedPath, pathWithoutLocale, type Locale } from '@/lib/locales';
import { site } from '@/lib/site';
import { guestLinks } from '@/lib/site-shell-copy';
import { HeaderFrame } from './header-frame';
import { MobileMenu } from './mobile-menu';
import { PhoneLink } from './phone-link';
import styles from './shell.module.css';

type MenuProps = { locale: Locale; copy: MenuCopy; translations: Record<string, Locale[]> };

function LanguageSwitch({ locale, copy, translations }: MenuProps) {
  const label = copy.language;
  const path = pathWithoutLocale(usePathname() ?? '/');

  return (
    <details
      name="header-disclosure"
      className={styles.languageSwitch}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && event.currentTarget.open) {
          event.preventDefault();
          event.currentTarget.open = false;
          event.currentTarget.querySelector('summary')?.focus();
        }
      }}
    >
      <summary className={styles.languageToggle} aria-label={`${locale.toUpperCase()} · ${label} (${languageNames[locale]})`}>
        {locale.toUpperCase()}
      </summary>
      <nav className={styles.languagePanel} aria-label={label}>
        {locales.map((language) => (
          <a
            key={language}
            href={localizedPath(translations[path] && !translations[path].includes(language) ? '/akczii/' : path, language)}
            hrefLang={language}
            lang={language}
            aria-current={language === locale ? 'page' : undefined}
            onClick={(event) => {
              const destination = new URL(event.currentTarget.href);
              destination.search = window.location.search;
              destination.hash = window.location.hash;
              event.currentTarget.href = destination.href;
            }}
          >
            {languageNames[language]}
          </a>
        ))}
      </nav>
    </details>
  );
}

function Header({ locale, copy, translations, contacts }: MenuProps & { contacts: SiteContacts }) {
  const logo = (
    <a href={localizedPath('/', locale)} className={styles.logo} aria-label={copy.home}>
      <Image src={site.logo} alt={site.fullName} width={137} height={109} unoptimized />
    </a>
  );
  const language = <LanguageSwitch locale={locale} copy={copy} translations={translations} />;

  return (
    <HeaderFrame lang={locale}>
      <div className={`${styles.headerInner} ${styles.headerLayout} container`}>
        <div className={styles.mobileControls}>
          <MobileMenu locale={locale} copy={copy} contacts={contacts} logo={logo} language={language} />
        </div>
        {logo}
        <nav className={styles.desktopNav} aria-label={copy.mainNav}>
          {contacts.navigation.map((href, index) => (
            <a key={index} href={localizedPath(href, locale)}>{copy['link' + index]}</a>
          ))}
        </nav>
        <div className={styles.headerActions}>
          <PhoneLink className={styles.headerPhone} phone={contacts.phone} href={contacts.phoneHref} locale={locale}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7.5 3.5H5a2 2 0 0 0-2 2c0 8.6 7 15.5 15.5 15.5a2 2 0 0 0 2-2v-2.5l-4.7-2-1.6 2a12.3 12.3 0 0 1-6.7-6.7l2-1.6z" />
            </svg>
          </PhoneLink>
          <div className={styles.headerLanguage}>{language}</div>
        </div>
      </div>
    </HeaderFrame>
  );
}

type RoomLink = { slug: string; title: string };

function Footer({ locale, copy, rooms, year, analytics, contacts }: {
  locale: Locale; copy: MenuCopy; rooms: RoomLink[]; year: number; analytics: ReactNode; contacts: SiteContacts;
}) {
  return (
    <footer className={styles.footer} lang={locale}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.footerContact}>
          <p>{contacts.footerAddress}</p>
          <PhoneLink className={styles.footerPhone} phone={contacts.phone} href={contacts.phoneHref} locale={locale} />
          <PhoneLink prefix={copy.hotel} phone={contacts.hotelPhone} href={contacts.hotelPhoneHref} locale={locale} />
          <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
          <a href={contacts.mapUrl}>{copy.directions}</a>
          <div className={styles.footerSocial}>
            <a href={contacts.vk}>{copy.vk}</a>
            <a href={contacts.max}>{copy.max}</a>
          </div>
        </div>
        <div className={styles.footerNavigation}>
          <nav aria-label={copy.resortNav}>
            <h2>{copy.resort}</h2>
            {contacts.navigation.map((href, index) => (
              <a key={index} href={localizedPath(href, locale)}>
                {copy['link' + index]}
              </a>
            ))}
            <a id="map" href={localizedPath(contacts.resortMapUrl, locale)}>{copy.mapTitle}</a>
          </nav>
          <nav aria-label={copy.guests}>
            <h2>{copy.guests}</h2>
            <a href={localizedPath(contacts.certificatesUrl, locale)}>{copy.certificates}</a>
            {guestLinks.map(({ key }) => <a key={key} href={localizedPath(contacts[`${key}Url`], locale)}>{copy[key]}</a>)}
          </nav>
        </div>
        <nav aria-label={copy.roomNav}>
          <h2>{copy.rooms}</h2>
          {rooms.map((room) => <a key={room.slug} href={localizedPath(`/hotel/${room.slug}/`, locale)}>{room.title}</a>)}
          <a href={localizedPath(contacts.bookingUrl, locale)} data-analytics="booking_click">{copy.bookRoom}</a>
        </nav>
      </div>
      <div className={`container ${styles.footerBase}`}>
        <span>© {year} RiverSide Country Club</span>
        <span>{copy.registration} {contacts.registration}</span>
        <a href={localizedPath(contacts.legalUrl, locale)}>{copy.legal}</a>
        {analytics}
      </div>
    </footer>
  );
}

export function SiteShell({ children, rooms, year, locale, analytics, copy, translations, contacts }: MenuProps & {
  children: ReactNode; rooms: RoomLink[]; year: number; analytics: ReactNode; contacts: SiteContacts;
}) {
  return (
    <>
      <a className="skip-link" href="#main" lang={locale}>{copy.skip}</a>
      <Header locale={locale} copy={copy} translations={translations} contacts={contacts} />
      <main id="main" tabIndex={-1} lang={locale}>{children}</main>
      <Footer locale={locale} copy={copy} rooms={rooms} year={year} analytics={analytics} contacts={contacts} />
    </>
  );
}
