import content from '@/data/content.json';
import { bookingCopy } from '@/components/booking/booking-copy';
import { photoAlt, text } from '@/components/home/home-sections-copy';
import { hotelLabels, localizedRoom, roomLabels, roomPriceFrom, type Room } from '@/components/hotel/hotel-copy';
import { hotelServicesCopy } from '@/components/hotel/hotel-services-copy';
import { roomPhotoAlt } from '@/components/hotel/room-photo-alt';
import { stayCopy } from '@/components/hotel/stay-copy';
import { homeCopy } from '@/lib/home-copy';
import { activityTags } from '@/lib/activity-tags';
import { bathOffer, foods, hotelOffers } from '@/lib/content-pages';
import { heroImages, homePoster, homeSections, hotelCover, servicePhotos } from '@/lib/page-photos';
import { secondaryText } from '@/lib/secondary-text';
import type { Locale } from '@/lib/locales';
import type { PageModel } from './layout';
import type { Benefit } from './lists';
import { menuDishes } from './menu-dishes';

function benefits(key: string, values: readonly (readonly string[])[]): Benefit[] {
  return values.map(([title, note], i) => ({ id: key + '-' + i, title, note, href: '' }));
}

export function offerCards(model: PageModel, locale: Locale, homepage = false) {
  const t = secondaryText(locale);
  const copy = homeCopy[locale];
  return model.section('offers', 'Спецпредложения', {
    ...(homepage ? { title: t('Спецпредложения'), allOffers: copy.allOffers } : {}),
    details: copy.details,
  });
}

export function homeContent(model: PageModel, locale: Locale) {
  const c = homeCopy[locale];
  const guest = text[locale];
  return {
    hero: model.section('hero', 'Обложка и видео', {
      eyebrow: 'RiverSide Country Club',
      title: c.slogan,
      line: c.sloganLine,
      description: c.heroDescription,
      poster: { src: homePoster, alt: c.heroImageAlt },
    }),
    overview: model.section('overview', 'Об отеле и преимущества', {
      label: c.introLabel,
      title: c.introHeading,
      line: c.introHeadingLine,
      intro: c.intro,
      facts: benefits('facts', c.introFacts(roomPriceFrom(locale))),
    }),
    activities: model.section('activities', 'Чем заняться', {
      title: guest.title,
      gallery: secondaryText(locale)('Фотогалерея'),
      cards: homeSections.map(({ key, image }, index) => {
        const [title, description, button]: readonly string[] = guest[key];
        const tags = Object.entries(activityTags[index]).map(([id, href]) => ({
          id, href, title: guest.tags[id as keyof typeof guest.tags],
        }));
        return { title, description, button, tags, photo: { src: image, alt: photoAlt[locale][key] } };
      }),
    }),
    offers: offerCards(model, locale, true),
  };
}

export function hotelContent(model: PageModel, locale: Locale) {
  const c = hotelLabels[locale];
  const t = secondaryText(locale);
  const { photoAlt, ...services } = hotelServicesCopy[locale];
  const hero = model.section('hero', 'Обложка и слайд-шоу', {
    eyebrow: 'RiverSide Country Club',
    title: c.hotel,
    line: c.river,
    intro: c.intro,
    button: c.book,
    cover: { src: hotelCover, alt: c.heroAlt },
    slides: heroImages.map((src, index) => ({ src, alt: c.slideshowAlts[index] })),
  });
  return {
    hero,
    search: model.section('search', 'Поиск номера', {}),
    overview: model.section('overview', 'Об отеле', {
      overview: c.overview,
      overviewDescription: c.overviewDescription,
      advantages: benefits('advantages', c.advantages),
    }),
    rooms: model.section('rooms', 'Каталог номеров', {
      title: c.rooms,
      description: c.categories,
      details: roomLabels[locale].details,
      dates: roomLabels[locale].dates,
      cards: content.rooms.map((room) => {
        const { title, beds, features, description } = localizedRoom(room, locale);
        return {
          title,
          beds,
          features,
          description,
          photo: { src: room.images[0], alt: roomPhotoAlt(room.images[0], title, locale) },
        };
      }),
    }),
    services: model.section('services', 'Оздоровление и досуг', {
      ...services,
      bath: [services.bath[0], t(bathOffer.title) + '. ' + services.bath[1]],
      photos: {
        beach: { src: servicePhotos.beach, alt: photoAlt.beach },
        'summer-cafe': { src: servicePhotos.cafe, alt: photoAlt['summer-cafe'] },
        spa: { src: servicePhotos.spa, alt: photoAlt.spa },
        bath: { src: servicePhotos.bath, alt: photoAlt.bath },
      },
    }),
    dining: model.section('dining', 'Питание', {
      title: t('Питание в комплексе'),
      description: t('Завтраки, лобби-бар, буфет и доставка в номер.'),
      breakfast: t('Завтраки в отеле'),
      breakfastTitle: t('Континентальные завтраки'),
      buffetTitle: t('Меню буфета'),
      barTitle: t('Барная карта'),
      buffetMenu: menuDishes('buffet', locale),
      barMenu: menuDishes('bar', locale),
      breakfastMenu: menuDishes('breakfast', locale),
      cards: foods.map(({ name, copy, details, photos }) => ({
        name: t(name),
        copy: t(copy),
        details: details?.map(t),
        photos: photos.map(({ src, alt }) => ({ src, alt: t(alt) })),
      })),
    }),
  };
}

export function roomContent(model: PageModel, locale: Locale, room: Room) {
  const c = roomLabels[locale];
  const { title, beds, features, description } = localizedRoom(room, locale);
  const t = secondaryText(locale);
  const picture = (src: string) => ({ src, alt: roomPhotoAlt(src, title, locale) });
  return {
    hero: model.section('hero', 'Обложка номера', {
      eyebrow: c.eyebrow,
      title,
      button: c.book,
      cover: picture(room.images[0]),
    }),
    details: model.section('details', 'Описание и фотографии номера', {
      about: c.about,
      description,
      beds,
      features,
      terms: c.terms,
      dates: c.dates,
      allRooms: c.allRooms,
      labels: { area: c.area, occupancy: c.occupancy, beds: c.beds, features: c.features, rate: c.rate, photos: c.photos },
      photos: [...room.images.slice(1), room.images[0]].map(picture),
    }),
    stay: model.section('stay', 'Услуги и условия проживания', {
      ...stayCopy[locale],
      services: benefits('services', stayCopy[locale].services),
      offers: benefits('offers', hotelOffers.map(({ title, note }) => [t(title), note ? t(note) : ''])),
    }),
  };
}

export function bookingContent(model: PageModel, locale: Locale) {
  const c = bookingCopy[locale];
  return {
    heading: model.section('heading', 'О бронировании', { title: c.title, hotel: c.hotel, description: c.description }),
    actions: model.section('actions', 'Ссылки и помощь', { open: c.open, room: c.room, rooms: c.rooms, support: c.support }),
    widget: model.section('widget', 'Модуль TravelLine', {}),
  };
}
