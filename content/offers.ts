import { cache } from 'react';
import { site } from '@/lib/site';
import type { Locale } from '@/lib/locales';
import { availableSlug, cardFor, offerPath, starterCards, type Promotion } from './offer-data';

export const promotions = cache(async (): Promise<Promotion[]> =>
  starterCards().map((card, i) => ({ ...card, id: i, layout: [] }))
);

export async function publishedCards(locale: Locale, home: boolean) {
  const offers = await promotions();
  return offers
    .filter((doc) => doc.language === locale && (home ? doc.homepage : doc.listing))
    .map((doc) => cardFor(doc, home));
}

export const getOffer = cache(async (slug: string, locale: Locale) => {
  if (!availableSlug(slug)) return;
  const offers = await promotions();
  return offers.find((doc) => doc.mode === 'page' && doc.slug === slug && doc.language === locale);
});

export function offerAlternates(doc: Promotion, offers: Promotion[]) {
  const versions = offers.filter((row) => row.mode === 'page' && row.slug === doc.slug);
  const languages: Record<string, string> = {};
  for (const row of versions) languages[row.language] = new URL(offerPath(row), site.url).href;
  languages['x-default'] = languages.ru || languages[versions[0].language];
  return languages;
}

export async function offerTranslations() {
  const result: Record<string, Locale[]> = {};
  for (const doc of await promotions()) {
    if (doc.mode !== 'page') continue;
    const path = '/' + doc.slug + '/';
    (result[path] ??= []).push(doc.language as Locale);
  }
  return result;
}
