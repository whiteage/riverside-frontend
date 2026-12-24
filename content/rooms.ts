import type { Locale } from '@/lib/locales';
import { starterRooms, visibleRooms } from './room-data';

export async function readRooms(locale: Locale) {
  return visibleRooms(starterRooms(), locale);
}

export async function findRoom(slug: string, locale: Locale) {
  return (await readRooms(locale)).find(room => room.slug === slug);
}
