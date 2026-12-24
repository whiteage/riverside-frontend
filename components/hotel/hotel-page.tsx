import { Blocks } from '@/content/Blocks';
import type { PageModel } from '@/content/layout';
import { pageModel } from '@/content/read';
import { hotelContent } from '@/content/hotel';
import { BookingSearch } from '@/components/booking/booking-search';
import { lowestRoom, roomCard } from '@/content/room-data';
import { readRooms } from '@/content/rooms';
import { BreadcrumbJsonLd } from '@/components/breadcrumbs';
import { StructuredData } from '@/components/structured-data';
import { site } from '@/lib/site';
import { Hero } from '@/components/home/hero';
import { hotelCover } from '@/lib/page-photos';
import { localizedPath, type Locale } from '@/lib/locales';
import { pageMetadata } from '@/lib/seo';
import { hotelLabels, roomRate } from './hotel-copy';
import { HotelDining } from './hotel-dining';
import { HotelOverview } from './hotel-overview';
import { HotelServices } from './hotel-services';
import { RoomBook } from './room-book';
import styles from './hotel.module.css';

export function hotelMetadata(locale: Locale = 'ru') {
  const { title, description, heroAlt } = hotelLabels[locale];
  return pageMetadata(title, description, '/hotel/', hotelCover, locale, heroAlt);
}

export async function HotelPage({ locale = 'ru', live }: { locale?: Locale; live?: PageModel }) {
  const copy = hotelLabels[locale];
  const [model, categories] = await Promise.all([live ?? pageModel('/hotel/', locale), readRooms(locale)]);
  const { hero, overview, rooms, services, dining } = hotelContent(model, locale);
  const cards = categories.map((room) => roomCard(room, locale, rooms.cards));
  const minimum = lowestRoom(categories);
  const count = categories.length;
  const ending = new Intl.PluralRules(locale).select(count);
  const categoryCount = {
    ru: count + ' ' + (ending === 'one' ? 'категория' : ending === 'few' ? 'категории' : 'категорий'),
    en: count + (count === 1 ? ' category' : ' categories'),
    de: count + (count === 1 ? ' Kategorie' : ' Kategorien'),
    zh: count + ' 种房型',
  }[locale];
  const advantages = overview.advantages.map((item) =>
    item.id === 'advantages-0' && item.note === copy.advantages[0][1] ? { ...item, note: categoryCount } : item);

  return (
    <>
      <Blocks
        model={model}
        locale={locale}
        sections={{
          hero: (
            <Hero
              eyebrow={hero.eyebrow}
              title={
                <>
                  {hero.title} <br />
                  {hero.line}
                </>
              }
              description={
                <>
                  {hero.intro}
                  {minimum && <><br /><strong>{roomRate(locale, minimum)}</strong></>}
                </>
              }
              image={hero.cover.src}
              imageAlt={hero.cover.alt}
              slideshow={hero.slides.map((photo) => photo.src)}
              slideshowAlts={hero.slides.map((photo) => photo.alt)}
            >
              <a href={localizedPath('/booking/', locale)} className="button button--light" data-analytics="booking_click">
                {hero.button}
              </a>
            </Hero>
          ),
          search: (
            <div id="tl-search-form" className="container">
              <BookingSearch locale={locale} />
            </div>
          ),
          overview: <HotelOverview copy={{ ...overview, advantages }} locale={locale} />,
          rooms: (
            <section className={styles.section} id="rooms">
              <StructuredData
                data={{
                  '@type': 'ItemList',
                  name: rooms.title,
                  itemListElement: cards.map((room, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    name: room.title,
                    url: new URL(localizedPath(`/hotel/${room.slug}/`, locale), site.url).href,
                  })),
                }}
              />
              <div className="container">
                <div className={styles.sectionHeader}>
                  <h2>{rooms.title}</h2>
                  {cards.length > 0 ? <p>{rooms.description}</p> : (
                    <a className="button" href={localizedPath('/booking/', locale)} data-analytics="booking_click">{hero.button}</a>
                  )}
                </div>
                {cards.length > 0 && <RoomBook rooms={cards} locale={locale} catalog={rooms} />}
              </div>
            </section>
          ),
          services: <HotelServices locale={locale} copy={services} />,
          dining: <HotelDining locale={locale} content={dining} />,
        }}
      />
      <BreadcrumbJsonLd items={[{ label: copy.home, href: localizedPath('/', locale) }, { label: hero.title }]} />
    </>
  );
}
