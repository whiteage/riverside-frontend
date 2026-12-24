import type { MetadataRoute } from 'next';
import { cardFor, coverFor, offerPath } from '@/content/offer-data';
import { layoutPhotos } from '@/content/layout';
import { offerAlternates, promotions } from '@/content/offers';
import { readRooms } from '@/content/rooms';
import { languageAlternates, locales } from '@/lib/locales';
import { publicPagePaths } from '@/lib/page-paths';
import { pagePhotos } from '@/lib/page-photos';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [offers, rooms] = await Promise.all([promotions(), readRooms('ru')]);
  const visible = new Map(rooms.map((room) => [`/hotel/${room.slug}/`, room]));
  const paths = [...publicPagePaths.filter((path) => !/^\/hotel\/[^/]+\/$/.test(path)), ...visible.keys()];
  const entries: MetadataRoute.Sitemap = paths.flatMap((path) => {
    const alternatives = languageAlternates(path);
    const languages = Object.fromEntries(Object.entries(alternatives).map(([language, href]) => [language, new URL(href, site.url).href]));
    return locales.map((locale) => {
      const photos = new Set(pagePhotos(path));
      const room = visible.get(path);
      if (room?.cover) photos.add(room.cover.src);
      if (room?.gallery) for (const photo of room.gallery) photos.add(photo.src);
      if (room && !photos.size) for (const src of room.images) photos.add(src);
      if (path === '/hotel/') for (const category of rooms) photos.add(category.images[0]);
      if (path === '/' || path === '/akczii/') {
        for (const doc of offers) {
          if (doc.language !== locale || !(path === '/' ? doc.homepage : doc.listing)) continue;
          const card = cardFor(doc, path === '/');
          photos.add(card.photo.src);
          if (card.mobile) photos.add(card.mobile.src);
        }
      }
      const images = [...photos].map(src => new URL(src, site.url).href);
      return { url: languages[locale], alternates: { languages }, ...(images.length ? { images } : {}) };
    });
  });
  for (const doc of offers) {
    if (doc.mode !== 'page') continue;
    const photos = new Set(layoutPhotos(doc.layout));
    if (doc.layout.some(block => block.id === 'hero' && !block.hidden)) photos.add(coverFor(doc).src);
    entries.push({
      url: new URL(offerPath(doc), site.url).href, alternates: { languages: offerAlternates(doc, offers) },
      images: [...photos].map(src => new URL(src, site.url).href),
    });
  }
  return entries;
}
