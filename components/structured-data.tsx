import { localizedPath, type Locale } from '@/lib/locales';
import { jsonLd } from '@/lib/seo';
import { site } from '@/lib/site';

type Photo = { src: string; alt: string };

export const hotelRef = { '@id': site.url + '/#hotel' };

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', ...data }) }} />;
}

export function imageObjects(photos: Photo[], locale: Locale) {
  return photos.map(({ src, alt }) => ({
    '@type': 'ImageObject',
    contentUrl: new URL(src, site.url).href,
    name: alt,
    inLanguage: locale,
  }));
}

export function PhotoCollection({ path, name, locale, photos }: {
  path: string; name: string; locale: Locale; photos: Photo[];
}) {
  const url = new URL(localizedPath(path, locale), site.url).href;
  return <StructuredData data={{
    '@type': 'ImageGallery',
    '@id': url,
    name, url,
    inLanguage: locale,
    about: hotelRef,
    image: imageObjects(photos, locale),
  }} />;
}
