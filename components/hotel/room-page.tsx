import { Blocks } from '@/content/Blocks';
import { PageModel } from '@/content/layout';
import { applySEO, pageSEO } from '@/content/metadata';
import { roomBookingPath, roomSections, starterRoom } from '@/content/room-data';
import { pageModel } from '@/content/read';
import { roomContent } from '@/content/hotel';
import { BreadcrumbJsonLd } from '@/components/breadcrumbs';
import { StructuredData, hotelRef, imageObjects } from '@/components/structured-data';
import { site } from '@/lib/site';
import { PhotoGallery } from '@/components/content/photo-gallery';
import { Hero } from '@/components/home/hero';
import { localizedPath, type Locale } from '@/lib/locales';
import { pageMetadata } from '@/lib/seo';
import { hotelLabels, roomGuests, roomLabels, roomRate, type Room } from './hotel-copy';
import { RoomStay } from './room-stay';
import styles from './hotel.module.css';

async function roomPageData(room: Room, locale: Locale, live?: PageModel) {
  // Only original categories have a saved layout in the separate pages collection.
  const original = starterRoom(room.starter);
  const model = live ?? (original ? await pageModel(`/hotel/${original.slug}/`, locale) : new PageModel());
  const sections = roomSections(room, locale, roomContent(model, locale, original ?? room));
  return { model, ...sections };
}

export async function roomMetadata(room: Room, locale: Locale = 'ru') {
  const copy = roomLabels[locale];
  const { hero: { title, cover }, details: { beds, features } } = await roomPageData(room, locale);
  const generated = pageMetadata(
    copy.metaTitle(title),
    copy.metaDescription(title, room.area, roomGuests(room, locale), beds, features),
    `/hotel/${room.slug}/`,
    cover.src,
    locale,
    cover.alt
  );
  const metadata = room.starter ? await pageSEO(`/hotel/${room.starter}/`, locale, generated) : generated;
  return applySEO(metadata, room);
}

export async function RoomPage({ room, locale = 'ru', live }: { room: Room; locale?: Locale; live?: PageModel }) {
  const booking = roomBookingPath(room, locale);
  const { model, hero, details, stay } = await roomPageData(room, locale, live);
  const copy = { ...roomLabels[locale], ...details.labels, ...details, photos: details.labels.photos };
  const { home, hotel } = hotelLabels[locale];
  const { title } = hero;
  const { description, beds, features, photos } = details;
  const rate = roomRate(locale, room);
  const guests = roomGuests(room, locale);
  const area = `${room.area} ${copy.squareMetres}`;
  const url = new URL(localizedPath(`/hotel/${room.slug}/`, locale), site.url).href;

  return (
    <>
      <StructuredData
        data={{
          '@type': 'HotelRoom',
          '@id': url + '#room',
          url,
          name: title,
          description,
          containedInPlace: hotelRef,
          floorSize: { '@type': 'QuantitativeValue', value: Number(room.area), unitCode: 'MTK' },
          occupancy: { '@type': 'QuantitativeValue', maxValue: room.maxGuests },
          bed: beds,
          amenityFeature: features.split(' · ').map((name) => ({
            '@type': 'LocationFeatureSpecification',
            name,
            value: true,
          })),
          image: imageObjects(photos.some((photo) => photo.src === hero.cover.src) ? photos : [hero.cover, ...photos], locale),
        }}
      />
      <Blocks
        model={model}
        locale={locale}
        sections={{
          hero: (
            <Hero
              eyebrow={hero.eyebrow}
              title={title}
              description={
                <>
                  {guests} · {area}
                  <br />
                  <strong>{rate}</strong>
                </>
              }
              image={hero.cover.src}
              imageAlt={hero.cover.alt}
            >
              <a href={booking} className="button button--light" data-analytics="booking_click">
                {hero.button}
              </a>
            </Hero>
          ),
          details: (
            <section className={styles.section} aria-labelledby="room-overview-title">
              <div className={`container ${styles.split}`}>
                <div>
                  <h2 id="room-overview-title">{copy.about}</h2>
                  <p className={styles.lead}>{description}</p>
                  <dl className={styles.specs}>
                    <div>
                      <dt>{copy.area}</dt>
                      <dd>{area}</dd>
                    </div>
                    <div>
                      <dt>{copy.occupancy}</dt>
                      <dd>{guests}</dd>
                    </div>
                    <div>
                      <dt>{details.labels.beds}</dt>
                      <dd>{beds}</dd>
                    </div>
                    <div>
                      <dt>{details.labels.features}</dt>
                      <dd>{features}</dd>
                    </div>
                    <div>
                      <dt>{copy.rate}</dt>
                      <dd>
                        <strong>{rate}</strong>
                      </dd>
                    </div>
                  </dl>
                  <div className={styles.actions}>
                    <a href={booking} className="button" data-analytics="booking_click">
                      {copy.dates}
                    </a>
                    <a href={localizedPath('/hotel/#rooms', locale)} className={styles.textLink}>
                      {copy.allRooms}
                    </a>
                  </div>
                  <p className={styles.terms}>{copy.terms}</p>
                </div>
                {photos.length > 0 && <div>
                  <PhotoGallery locale={locale} photos={photos} rail={{ label: copy.photos }} />
                </div>}
              </div>
            </section>
          ),
          stay: <RoomStay copy={stay} locale={locale} />,
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { label: home, href: localizedPath('/', locale) },
          { label: hotel, href: localizedPath('/hotel/', locale) },
          { label: title },
        ]}
      />
    </>
  );
}
