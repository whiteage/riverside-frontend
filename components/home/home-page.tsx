import { Blocks } from '@/content/Blocks';
import type { PageModel } from '@/content/layout';
import { pageModel, readDirections, readPricing } from '@/content/read';
import type { Directions } from '@/content/directions';
import { readRooms } from '@/content/rooms';
import { directionCopy } from './direction-copy';
import { homeContent } from '@/content/hotel';
import { Hero } from '@/components/home/hero';
import { StructuredData, hotelRef } from '@/components/structured-data';
import { site } from '@/lib/site';
import { HomeFeaturedOffers } from '@/components/home/home-featured-offers';
import { HomeGuestSections } from '@/components/home/home-guest-sections';
import { HomeOverview } from '@/components/home/home-overview';
import { homeCopy } from '@/lib/home-copy';
import type { Locale } from '@/lib/locales';
import { homePoster } from '@/lib/page-photos';
import { pageMetadata } from '@/lib/seo';
import styles from './home.module.css';

export function homeMetadata(locale: Locale) {
  const { title, description, heroImageAlt } = homeCopy[locale];
  return pageMetadata(title, description, '/', homePoster, locale, heroImageAlt);
}

export async function HomePage({ locale, live, settings }: { locale: Locale; live?: PageModel; settings?: Directions }) {
  const [model, directions, rooms, rates] = await Promise.all([
    live ?? pageModel('/', locale), settings ?? readDirections(), readRooms(locale), readPricing(),
  ]);
  const { hero, overview, activities, offers } = homeContent(model, locale);
  const display = directionCopy(locale, overview, activities, directions, rooms, rates);

  return (
    <>
      <StructuredData
        data={{
          '@type': 'WebSite',
          '@id': site.url + '/#website',
          url: site.url + '/',
          name: site.fullName,
          alternateName: site.name,
          publisher: hotelRef,
        }}
      />
      <Blocks
        model={model}
        locale={locale}
        sections={{
          hero: (
            <Hero
              eyebrow={hero.eyebrow}
              title={
                <span className={styles.slogan}>
                  {hero.title} <br />
                  {hero.line}
                </span>
              }
              image={hero.poster.src}
              imageAlt={hero.poster.alt}
              video={hero.poster.src === homePoster ? '/riverside/video/riverside-home-1080p.mp4?v=5c81ab8e' : undefined}
              portraitVideo="/riverside/video/home-portrait.mp4"
              compactVideo="/riverside/video/home-compact.webm?v=5c81ab8e"
              description={hero.description}
            >
              {model.visible('overview') && (
                <a href="#hotel-overview" className={styles.heroDown} aria-labelledby="hotel-overview-title" />
              )}
            </Hero>
          ),
          overview: <HomeOverview copy={display.overview} locale={locale} />,
          activities: <HomeGuestSections locale={locale} copy={display.activities} prices={display.prices} beachVisible={!!directions.beachVisible} />,
          offers: <HomeFeaturedOffers locale={locale} copy={offers} />,
        }}
      />
    </>
  );
}
