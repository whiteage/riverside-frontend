import { Blocks } from '@/content/Blocks';
import type { PageModel } from '@/content/layout';
import { pageModel } from '@/content/read';
import { mapContent } from '@/content/map';
import { BreadcrumbJsonLd } from '@/components/breadcrumbs';
import { PhotoGallery } from '@/components/content/photo-gallery';
import { localizedPath, type Locale } from '@/lib/locales';
import { shellText } from '@/lib/site-shell-copy';
import data from '@/public/resort-map/content.json';
import { ResortMap } from './resort-map';
import styles from './resort-map.module.css';

export async function MapPage({ locale, live }: { locale: Locale; live?: PageModel }) {
  const model = live ?? await pageModel('/map/', locale);
  const { heading, directory } = mapContent(model, locale);
  return (
    <div className={`container ${styles.page}`}>
      <BreadcrumbJsonLd
        items={[{ label: shellText[locale].home, href: localizedPath('/', locale) }, { label: heading.title }]}
      />
      <Blocks
        model={model}
        locale={locale}
        sections={{
          heading: (
            <header>
              <h1>{heading.title}</h1>
              <p>{heading.description}</p>
            </header>
          ),
          map: <ResortMap locale={locale} liveLocations={model.live ? directory.locations : undefined} />,
          directory: (
            <section className={styles.directory} aria-labelledby="map-directory">
              <h2 id="map-directory">{directory.title}</h2>
              {directory.locations.map((info, index) => {
                return (
                  <details key={data.locations[index].id}>
                    <summary>{info.title}</summary>
                    <p>{info.description}</p>
                    {info.photos.length > 0 && directory.illustrations && (
                      <p className={styles.illustrations}>{directory.illustrations}</p>
                    )}
                    <PhotoGallery locale={locale} photos={info.photos} />
                  </details>
                );
              })}
            </section>
          ),
        }}
      />
    </div>
  );
}
