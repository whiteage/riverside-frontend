import { notFound } from 'next/navigation';
import { BreadcrumbJsonLd } from '@/components/breadcrumbs';
import { getOffer, offerAlternates, promotions } from '@/content/offers';
import { coverFor } from '@/content/offer-data';
import { readContacts } from '@/content/read';
import { applySEO, pageSEO } from '@/content/metadata';
import { addressDefaults } from '@/content/contacts';
import { PromotionPage, SecondaryPage } from '@/components/content/secondary-pages';
import { getLocalizedContentPage, isArchivedOffer, offers } from '@/lib/content-pages';
import { localizedPath, pathWithoutLocale, type Locale } from '@/lib/locales';
import { beachCover, spaGallery, venues } from '@/lib/page-photos';
import { secondaryText } from '@/lib/secondary-text';
import { pageMetadata } from '@/lib/seo';
import { searchCopy } from '@/lib/search-copy';

export async function contentMetadata(slug: string[], locale: Locale) {
  const page = getLocalizedContentPage(slug, locale);
  if (page && isArchivedOffer(page.path)) return { robots: { index: false, follow: false } };
  if (!page) {
    const doc = slug.length === 1 && await getOffer(slug[0], locale);
    if (!doc) return {};
    const cover = coverFor(doc);
    const metadata = pageMetadata(doc.title, doc.summary, '/' + doc.slug + '/', cover.src, locale, cover.alt);
    const languages = offerAlternates(doc, await promotions());
    return applySEO({ ...metadata, alternates: { ...metadata.alternates, languages } }, doc);
  }
  const [title, description] = searchCopy(page, locale);
  const path = pathWithoutLocale(page.path);
  let summary = description;
  let seoTitle = title;
  if (path === '/contacts/') {
    const address = await readContacts(locale);
    const defaults = addressDefaults(locale);
    if (address.city !== defaults.city || address.street !== defaults.street) {
      seoTitle = `${page.title} · RiverSide`;
      summary = `${seoTitle} · ${address.address}`;
    }
  }
  const t = secondaryText(locale);
  const offer = offers.find(({ image }) => image === page.image);
  const covers: Record<string, { src: string; alt: string }> = {
    '/events/': { src: venues[0].image, alt: venues[0].alt },
    '/gallery/': spaGallery[0],
    '/river-beach/': { src: beachCover, alt: 'Открытый бассейн и шезлонги на пляже RiverSide' },
  };
  const cover = covers[path] ?? (offer && 'alt' in offer ? { src: offer.image, alt: offer.alt } : null);
  return pageSEO(path, locale, pageMetadata(seoTitle, summary, path, cover?.src ?? page.image, locale, cover ? t(cover.alt) : undefined));
}

const homeLabel = { ru: 'Главная', en: 'Home', de: 'Startseite', zh: '首页' };

export async function ContentRoute({ slug, locale }: { slug: string[]; locale: Locale }) {
  const page = getLocalizedContentPage(slug, locale);
  if (page && isArchivedOffer(page.path)) notFound();
  if (!page) {
    const doc = slug.length === 1 && await getOffer(slug[0], locale);
    if (!doc) notFound();
    return <>
      <BreadcrumbJsonLd items={[
        { label: homeLabel[locale], href: localizedPath('/', locale) },
        { label: secondaryText(locale)('Спецпредложения'), href: localizedPath('/akczii/', locale) },
        { label: doc.title },
      ]} />
      <PromotionPage doc={doc} />
    </>;
  }

  const items: { label: string; href?: string }[] = [{ label: homeLabel[locale], href: localizedPath('/', locale) }];
  const parentSlug = slug.length > 1
    ? slug.slice(0, -1)
    : offers.some((offer) => offer.slug === slug[0]) ? ['akczii'] : [];
  const parent = getLocalizedContentPage(parentSlug, locale);
  if (parent) items.push({ label: parent.title, href: localizedPath(parent.path, locale) });
  items.push({ label: page.title, href: localizedPath(page.path, locale) });

  return (
    <>
      <BreadcrumbJsonLd items={items} />
      <SecondaryPage page={page} slug={slug} locale={locale} />
    </>
  );
}
