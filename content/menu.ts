import content from '@/data/content.json';
import { type Locale } from '@/lib/locales';
import { navigation } from '@/lib/site';
import { homeMapCopy } from '@/lib/home-map-copy';
import { roomTitleForLocale } from '@/lib/room-titles';
import { navigationLabels, shellText } from '@/lib/site-shell-copy';
import { certificateTitles } from '@/lib/certificates';
import { addressDefaults } from './contacts';

export type MenuCopy = Record<string, string>;

export function menuDefaults(locale: Locale): MenuCopy {
  const values: MenuCopy = {
    ...addressDefaults(locale),
    ...shellText[locale],
    mapTitle: homeMapCopy[locale].pageTitle,
    max: 'MAX',
    certificates: certificateTitles[locale],
  };
  navigation.forEach(({ href, label }, index) => {
    values['link' + index] = navigationLabels[locale][href] ?? label;
  });
  content.rooms.forEach((room, index) => {
    values['room' + index] = roomTitleForLocale(locale, room);
  });
  return values;
}
