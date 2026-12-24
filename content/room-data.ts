import content from '@/data/content.json';
import { localizedRoom, type Room } from '@/components/hotel/hotel-copy';
import { roomPhotoAlt } from '@/components/hotel/room-photo-alt';
import { localizedPath, type Locale } from '@/lib/locales';
import { mediaPath, validPhoto, type Picture } from './layout';
import type { roomContent } from './hotel';

type RoomText = Pick<Room, 'title' | 'beds' | 'features' | 'description' | 'seoTitle' | 'seoDescription'>;
type Media = { url: string; alt: string };
export type RoomDoc = RoomText & Partial<Record<Exclude<Locale, 'ru'>, Partial<RoomText>>> & {
  starter?: string;
  slug: string;
  travelLineId: string;
  priceFrom: number;
  area: number;
  maxGuests: number;
  order: number;
  visible: boolean;
  cover?: Media;
  gallery?: Media[];
};

export const validRoomSlug = (value: unknown): value is string =>
  typeof value === 'string' && value.length <= 90 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
export const validTravelLineId = (value: unknown): value is string =>
  typeof value === 'string' && /^[1-9]\d{0,14}$/.test(value);
export const starterRoom = (slug?: string) => content.rooms.find((room) => room.slug === slug);

export function starterRooms(): RoomDoc[] {
  return content.rooms.map((room, index) => {
    const translation = (locale: Locale) => {
      const { title, beds, features, description } = localizedRoom(room, locale);
      return { title, beds, features, description };
    };
    return {
      slug: room.slug, starter: room.slug, travelLineId: room.id,
      priceFrom: room.priceFrom, area: Number(room.area), maxGuests: room.maxGuests,
      order: 10 * (index + 1), visible: true,
      ...translation('ru'), en: translation('en'), de: translation('de'), zh: translation('zh'),
    };
  });
}

function mediaPicture(media: Media | undefined, title: string): Picture | undefined {
  if (!media || typeof media.url !== 'string' || !URL.canParse(media.url, 'http://localhost')) return;
  const src = mediaPath(media.url);
  if (validPhoto(src)) return { src, alt: media.alt?.trim() || title };
}

// The CMS primary key and the TravelLine room type are independent identifiers.
export function roomFromDoc(doc: RoomDoc, locale: Locale, preview = false): Room | undefined {
  if (!validRoomSlug(doc.slug)) return;
  const travelLineId = validTravelLineId(doc.travelLineId) ? doc.travelLineId : '';
  if (!travelLineId && !preview) return;
  if (!Number.isSafeInteger(doc.priceFrom) || doc.priceFrom <= 0 ||
      !Number.isSafeInteger(doc.maxGuests) || doc.maxGuests <= 0 ||
      !Number.isFinite(doc.area) || doc.area <= 0) return;
  const original = starterRoom(doc.starter);
  const translation = locale === 'ru' ? doc : doc[locale];
  const field = (key: 'title' | 'beds' | 'description' | 'features') => translation?.[key]?.trim() || doc[key]?.trim();
  const title = field('title');
  if (!title) return;
  const cover = mediaPicture(doc.cover, title);
  const primary = cover?.src ?? original?.images[0];
  if (!primary) return;
  const gallery = (doc.gallery ?? []).flatMap((media) => mediaPicture(media, title) ?? []);
  const images = gallery.length ? gallery.map(({ src }) => src) : original?.images.slice(1) ?? [];
  return {
    id: travelLineId, slug: doc.slug, starter: original?.slug, locale,
    title, beds: field('beds') ?? '', features: field('features') ?? '', description: field('description') ?? '',
    // Let pageSEO use the saved page or generated metadata in the current language.
    seoTitle: translation?.seoTitle?.trim() || undefined,
    seoDescription: translation?.seoDescription?.trim() || undefined,
    area: String(doc.area), priceFrom: doc.priceFrom, maxGuests: doc.maxGuests,
    images: [...new Set([primary, ...images])], cover, gallery: gallery.length ? gallery : undefined,
  };
}

export function visibleRooms(docs: RoomDoc[], locale: Locale): Room[] {
  return docs.filter((doc) => doc.visible).sort((a, b) => a.order - b.order)
    .flatMap((doc) => roomFromDoc(doc, locale) ?? []);
}

export function lowestRoom(rooms: readonly Room[]) {
  return rooms.reduce<Room | undefined>((lowest, room) =>
    !lowest || room.priceFrom < lowest.priceFrom ? room : lowest, undefined);
}

export function roomBookingPath(room: Room, locale: Locale) {
  return localizedPath(validTravelLineId(room.id) ? '/booking/?room-type=' + room.id : '/booking/', locale);
}

export function bookingRoom(rooms: readonly Room[], params: URLSearchParams) {
  // TravelLine controls what can be booked. Never filter its query by the site's cards.
  const id = params.get('room-type') ?? params.get('be-room');
  return rooms.find((item) => item.id === id);
}

export function roomCover(room: Room, locale: Locale): Picture {
  return room.cover ?? { src: room.images[0], alt: roomPhotoAlt(room.images[0], room.title, locale) };
}

// Page editors originally stored complete snapshots, including the default values.
// Retain edits to those slots while allowing each changed category field to take precedence.
export function roomCopy(room: Room, locale: Locale, saved: RoomText) {
  const source = starterRoom(room.starter);
  const preset = source && localizedRoom(source, locale);
  const field = (key: 'title' | 'beds' | 'features' | 'description') =>
    preset && room[key] === preset[key] ? saved[key] : room[key];
  return { title: field('title'), beds: field('beds'), features: field('features'), description: field('description') };
}

type Card = RoomText & { photo: Picture };
export function roomCard(room: Room, locale: Locale, cards: readonly Card[]) {
  // A reordering in the catalog must not move existing photos onto another room.
  const index = content.rooms.findIndex((entry) => entry.slug === room.starter);
  const saved = cards[index];
  return {
    ...room,
    ...(saved && roomCopy(room, locale, saved)),
    photo: room.cover ?? saved?.photo ?? roomCover(room, locale),
  };
}

export function roomSections(room: Room, locale: Locale, saved: ReturnType<typeof roomContent>) {
  const { title, ...text } = roomCopy(room, locale, { title: saved.hero.title, ...saved.details });
  const cover = room.cover ?? saved.hero.cover;
  const oldCover = starterRoom(room.starter)?.images[0] ?? room.images[0];
  const photos = room.gallery ?? saved.details.photos.map((photo) =>
    room.cover && photo.src === oldCover ? room.cover : photo);
  return {
    hero: { ...saved.hero, title, cover },
    details: { ...saved.details, ...text, photos },
    stay: saved.stay,
  };
}
