import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { offerTranslations } from '@/content/offers';
import { readRooms } from '@/content/rooms';
import { menuDefaults, type MenuCopy } from '@/content/menu';
import type { Room } from '@/components/hotel/hotel-copy';
import { readMenu, readContacts } from '@/content/read';
import { SiteAnalytics } from '@/components/site-analytics';
import { SiteShell } from '@/components/site-shell';
import content from '@/data/content.json';
import type { Locale } from '@/lib/locales';
import { indexingEnabled, jsonLd } from '@/lib/seo';
import { analyticsCounter, site } from '@/lib/site';
import '../public/fonts/noto-sans-sc.css';
import './globals.css';

export const manrope = localFont({ src: '../public/fonts/manrope.woff2', variable: '--font-manrope', weight: '200 800', display: 'swap' });
export function roomLinks(rooms: Room[], copy: MenuCopy, locale: Locale) {
  const defaults = menuDefaults(locale);
  return rooms.map((room) => {
    const index = content.rooms.findIndex((source) => source.slug === room.starter);
    const key = 'room' + index;
    const label = index >= 0 && copy[key] && copy[key] !== defaults[key] ? copy[key] : room.title;
    return { slug: room.slug, title: label };
  });
}

const siteMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s — ${site.name}` },
  robots: indexingEnabled
    ? { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 }
    : { index: false, follow: false },
  verification: indexingEnabled ? {
    google: process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined,
    yandex: process.env.YANDEX_SITE_VERIFICATION?.trim() || undefined,
  } : undefined,
  icons: { icon: site.logo },
  formatDetection: { telephone: false },
};

export function layoutMetadata(locale: Locale): Metadata {
  const description = {
    ru: 'Отель и комплекс RiverSide на берегу реки в Калининграде.',
    en: 'RiverSide hotel and leisure resort on the riverbank in Kaliningrad.',
    de: 'RiverSide Hotel und Freizeitresort am Flussufer in Kaliningrad.',
    zh: 'RiverSide 是位于加里宁格勒河畔的酒店及休闲度假区。',
  };
  return { ...siteMetadata, description: description[locale] };
}

function hotelSchema(contacts: Awaited<ReturnType<typeof readContacts>>, rooms: Room[], locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    '@id': `${site.url}/#hotel`,
    name: site.name,
    alternateName: locale === 'ru' ? [site.fullName, 'Риверсайд'] : [site.fullName],
    url: `${site.url}/hotel/`,
    logo: new URL(site.logo, site.url).href,
    image: [site.image, ...rooms.map((room) => room.images[0])].map((src) => new URL(src, site.url).href),
    telephone: contacts.hotelPhoneHref.slice(4),
    numberOfRooms: 57,
    sameAs: [contacts.vk],
    email: contacts.email,
    identifier: contacts.registration,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contacts.street,
      addressLocality: contacts.city,
      addressRegion: {
        ru: 'Калининградская область', en: 'Kaliningrad Oblast', de: 'Oblast Kaliningrad', zh: '加里宁格勒州',
      }[locale],
      addressCountry: 'RU',
    },
    hasMap: contacts.mapUrl,
  };
}

export async function SiteLayout({ children, locale }: { children: ReactNode; locale: Locale }) {
  const [copy, translations, rooms, contacts] = await Promise.all([
    readMenu(locale), offerTranslations(), readRooms(locale), readContacts(locale),
  ]);
  const hotel = hotelSchema(contacts, rooms, locale);
  const analytics = <SiteAnalytics counter={analyticsCounter} locale={locale} />;

  return (
    <html lang={locale} className={manrope.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(hotel) }} />
        <SiteShell copy={copy} translations={translations} contacts={contacts} rooms={roomLinks(rooms, copy, locale)} year={new Date().getFullYear()} locale={locale} analytics={analytics}>{children}</SiteShell>
      </body>
    </html>
  );
}
