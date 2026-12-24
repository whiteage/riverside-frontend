import type { Metadata } from 'next';
import { type Locale } from '@/lib/locales';
import type { SeoText } from './seo-fields';

export function applySEO(original: Metadata, copy?: SeoText): Metadata {
  const title = copy?.seoTitle?.trim();
  const description = copy?.seoDescription?.trim();
  if (!title && !description) return original;
  const text = { ...(title ? { title } : {}), ...(description ? { description } : {}) };
  return {
    ...original,
    ...(title ? { title: { absolute: title } } : {}),
    ...(description ? { description } : {}),
    openGraph: { ...original.openGraph, ...text },
    twitter: { ...original.twitter, ...text },
  };
}

export async function pageSEO(_path: string, _locale: Locale, fallback: Metadata | Promise<Metadata>) {
  return fallback;
}
