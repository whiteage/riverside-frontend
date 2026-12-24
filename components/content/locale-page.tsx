import { notFound } from 'next/navigation';
import { findRoom } from '@/content/rooms';
import { pageSEO } from '@/content/metadata';
import { HotelPage, hotelMetadata } from '@/components/hotel/hotel-page';
import { RoomPage, roomMetadata } from '@/components/hotel/room-page';
import { isArchivedOffer } from '@/lib/content-pages';
import type { Locale } from '@/lib/locales';
import { resortMapPath } from '@/lib/home-map-copy';
import { certificatePath } from '@/lib/certificates';
import { pagePaths } from '@/lib/page-paths';
import { ContentRoute, contentMetadata } from './content-route';

export function localizedPageParams() {
  return pagePaths
    .filter((path) => !['/', '/booking/', resortMapPath, certificatePath].includes(path) && !isArchivedOffer(path))
    .map((path) => ({ slug: path.slice(1, -1).split('/') }));
}

export async function localePageMetadata(slug: string[], locale: Locale) {
  if (slug[0] !== 'hotel') return contentMetadata(slug, locale);
  if (slug.length === 1) return pageSEO('/hotel/', locale, hotelMetadata(locale));
  const room = slug.length === 2 && await findRoom(slug[1], locale);
  return room ? roomMetadata(room, locale) : {};
}

export async function LocalePage({ slug, locale }: { slug: string[]; locale: Locale }) {
  if (slug[0] !== 'hotel') return <ContentRoute slug={slug} locale={locale} />;
  if (slug.length === 1) return <HotelPage locale={locale} />;
  const room = slug.length === 2 && await findRoom(slug[1], locale);
  if (!room) notFound();
  return <RoomPage room={room} locale={locale} />;
}
