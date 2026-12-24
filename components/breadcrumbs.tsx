import { jsonLd } from '@/lib/seo';
import { site } from '@/lib/site';

export function BreadcrumbJsonLd({ items }: { items: { label: string; href?: string }[] }) {
  const structured = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ label, href }, index) => ({
      '@type': 'ListItem', position: index + 1, name: label,
      ...(href ? { item: new URL(href, site.url).href } : {}),
    })),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />;
}
