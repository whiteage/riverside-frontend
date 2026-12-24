import type { Metadata } from 'next';
import dimensions from '@/data/photo-dimensions.json';
import { homeMapCopy, resortMapPath } from './home-map-copy';
import { languageAlternates, locales, localizedPath, type Locale } from './locales';
import { site } from './site';

export const indexingEnabled = process.env.SITE_INDEXING === 'true';

const ogLocales = { ru: 'ru_RU', en: 'en_GB', de: 'de_DE', zh: 'zh_CN' };

export function pageMetadata(title: string, description: string, path: string, image: string = site.image, locale: Locale = 'ru', imageAlt?: string): Metadata {
  const brandedTitle = title.includes(site.name) ? title : `${title} — ${site.name}`;
  const canonical = localizedPath(path, locale);
  const [width, height] = dimensions[image as keyof typeof dimensions] ?? [];
  const alt = imageAlt ?? (image === site.image ? homeMapCopy[locale].imageAlt : brandedTitle);
  const preview = { url: new URL(image, site.url).href, alt, width, height };
  return {
    title: { absolute: brandedTitle },
    description,
    alternates: { canonical, languages: languageAlternates(path) },
    openGraph: {
      type: 'website',
      locale: ogLocales[locale],
      alternateLocale: locales.filter((other) => other !== locale).map((other) => ogLocales[other]),
      siteName: site.fullName,
      url: canonical,
      title: brandedTitle,
      description,
      images: [preview],
    },
    twitter: {
      card: 'summary_large_image',
      title: brandedTitle,
      description,
      images: [preview],
    },
  };
}

export function mapMetadata(locale: Locale) {
  const { pageDescription } = homeMapCopy[locale];
  const title = {
    ru: 'Карта территории RiverSide в Калининграде',
    en: 'RiverSide resort map, Kaliningrad',
    de: 'Lageplan des RiverSide in Kaliningrad',
    zh: '加里宁格勒 RiverSide 度假区地图',
  }[locale];
  return pageMetadata(title, pageDescription, resortMapPath, undefined, locale);
}

export function jsonLd(value: Record<string, unknown>) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
