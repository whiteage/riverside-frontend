import { featuredOffers } from '@/lib/content-pages';
import { locales, localizedPath, type Locale } from '@/lib/locales';
import { pagePaths } from '@/lib/page-paths';
import { homeCovers } from '@/lib/page-photos';
import { secondaryText } from '@/lib/secondary-text';
import { mediaPath, type Picture, type Block } from './layout';

const reserved = new Set([
  ...pagePaths.map((p) => p.split('/')[1]),
  ...locales,
  'api',
  'admin',
  'cms-api',
  'cms-live',
  'media',
  'assets',
  'riverside',
  'resort-map',
  'wp-content',
  'residence',
  'offers',
  'category',
  'food',
  'restaurant',
  'pitaniye',
  'spa',
  'relaks',
  'health',
  'bath',
  'o-komplekse',
  'v-riverside-mozhno-so-svoim-i-bez-probkovogo-sbora',
]);

export const availableSlug = (slug: string) =>
  typeof slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 90 && !reserved.has(slug);

type Media = { url: string; alt: string };
export type Promotion = {
  seoTitle?: string;
  seoDescription?: string;
  id: number;
  mode: 'page' | 'link';
  language: Locale;
  slug?: string;
  href?: string;
  starter?: string;
  title: string;
  label: string;
  summary: string;
  image?: Media;
  mobile?: Media;
  cover?: Media;
  homepage: boolean;
  listing: boolean;
  order: number;
  items?: { title: string; description?: string }[];
  layout: Block[];
};
export type PromoCard = {
  id: number;
  href: string;
  title: string;
  label: string;
  summary: string;
  photo: Picture;
  mobile?: Picture;
};

export function offerLayout(): Block[] {
  return [
    {
      id: 'hero',
      name: 'Обложка · пустые поля берутся из карточки',
      kind: 'original',
      fields: { eyebrow: '', title: '', description: '', button: '' },
    },
    {
      id: 'details',
      name: 'Описание, состав предложения и условия',
      kind: 'original',
      fields: { intro: '', heading: '', bookingTitle: '', conditions: '' },
    },
    { id: 'request', name: 'Форма заявки', kind: 'original', fields: { title: '', description: '' } },
  ];
}

export function starterCards() {
  return locales.flatMap((language) => {
    const t = secondaryText(language);
    return featuredOffers.map((item, index) => ({
      language,
      mode: 'link' as const,
      starter: item.href,
      href: item.href,
      order: 10 * (index + 1),
      title: t(item.title),
      summary: t(item.summary),
      label: t(item.label),
      homepage: true,
      listing: true,
    }));
  });
}

export function cardFor(doc: Promotion, home: boolean): PromoCard {
  const item = featuredOffers.find((item) => item.href === doc.starter);
  const preset = home && item && !doc.image ? homeCovers[item.href] : undefined;
  const alt = secondaryText(doc.language)(preset?.alt || item?.alt || doc.title);
  const image = (file: Media) => ({ src: mediaPath(file.url), alt: file.alt });
  return {
    id: doc.id,
    title: doc.title,
    summary: doc.summary,
    label: doc.label,
    href: doc.mode === 'page' ? '/' + doc.slug + '/' : doc.href!,
    photo: doc.image ? image(doc.image) : { src: preset?.image ?? item!.image, alt },
    mobile: doc.mobile ? image(doc.mobile) : preset?.mobileImage ? { src: preset.mobileImage, alt } : undefined,
  };
}

export function coverFor(doc: Promotion): Picture {
  return doc.cover ? { src: mediaPath(doc.cover.url), alt: doc.cover.alt } : cardFor(doc, false).photo;
}

export const offerPath = (doc: Promotion) => localizedPath('/' + doc.slug + '/', doc.language);
