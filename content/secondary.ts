import content from '@/data/content.json';
import { roomPhotoAlt } from '@/components/hotel/room-photo-alt';
import { contactCopy } from '@/components/enquiry/contact-copy';
import { budgetCopy } from '@/components/enquiry/event-budget-copy';
import { enquiryCopy } from '@/components/enquiry/enquiry-copy';
import { eventQuoteCopy } from '@/components/enquiry/event-quote-copy';
import { type ContentPage, eventPhotos, helpEntries, offers, questions, sitePhotos } from '@/lib/content-pages';
import type { Locale } from '@/lib/locales';
import { beachCover, beachGallery, eventGallery, roomGallery, spaGallery, venues } from '@/lib/page-photos';
import { roomTitleForLocale } from '@/lib/room-titles';
import { secondaryText } from '@/lib/secondary-text';
import { hotelPolicies } from '@/lib/hotel-privacy';
import { localizedHelpBody } from '@/lib/secondary-help-copy';
import { site } from '@/lib/site';
import { addressDefaults, type SiteContacts } from './contacts';
import { shellText } from '@/lib/site-shell-copy';
import { offerCards } from './hotel';
import { isQuestion, type PageModel } from './layout';
import { menuDishes } from './menu-dishes';

export const documentGroups = [
  {
    name: 'ООО Отель «Риверсайд»',
    start: 0,
    labels: [
      'Политика конфиденциальности отеля',
      'Политика обработки персональных данных отеля',
      'Правила проживания в отеле',
      'Договор оферты отеля',
      'Выписка из единого реестра',
    ],
  },
  {
    name: 'ООО «Пицарита»',
    start: 5,
    labels: [
      'Политика конфиденциальности ООО «Пицарита»',
      'Политика обработки персональных данных ООО «Пицарита»',
      'Согласие на обработку персональных данных',
    ],
  },
];

const heading = (model: PageModel, page: ContentPage) =>
  model.section('heading', 'Заголовок страницы', { title: page.title, description: page.description });

export function galleryContent(model: PageModel, locale: Locale, page: ContentPage) {
  const t = secondaryText(locale);
  return {
    heading: heading(model, page),
    hotel: model.section('hotel', 'Номера отеля', {
      title: t('Номера отеля'),
      photos: roomGallery.map(({ room, src }) => ({ src, alt: roomPhotoAlt(src, roomTitleForLocale(locale, room), locale) })),
    }),
    spa: model.section('spa', 'СПА-зона', {
      title: t('СПА-зона отеля'),
      photos: spaGallery.map(({ src, alt }) => ({ src, alt: t(alt) })),
    }),
  };
}

export function eventsContent(model: PageModel, locale: Locale, page: ContentPage) {
  const t = secondaryText(locale);
  const budget = budgetCopy[locale];
  const { title, intro, guests, venues: venueNames, ...form } = eventQuoteCopy[locale];
  return {
    hero: model.section('hero', 'Обложка мероприятий', {
      eyebrow: 'RiverSide',
      title: page.title,
      description: t('Свадьбы, семейные праздники и деловые встречи на берегу реки.'),
      photo: { src: sitePhotos.wedding, alt: t('Молодожёны под цветочной аркой в беседке у реки') },
      button: t('Рассчитать бюджет'),
    }),
    venues: model.section('venues', 'Выбор площадки', {
      title: budget.chooseVenue,
      menu: t('Банкетное меню'),
      banquetMenu: menuDishes('banquet', locale),
      button: budget.request,
      select: budget.select,
      selected: budget.selected,
      checkCapacity: budget.checkCapacity,
      venueNames,
      cards: venues.map(({ image, alt, title, description, advantage }) => ({
        title: t(title),
        description: t(description),
        advantage: t(advantage),
        photo: { src: image, alt: t(alt) },
      })),
    }),
    calculator: model.section('calculator', 'Калькулятор мероприятий', {
      title: budget.title,
      format: budget.format,
      guestRate: budget.guestRate,
      guestLabel: guests,
      extras: budget.extras,
      summary: budget.summary,
      total: budget.total,
      disclaimer: budget.disclaimer,
      perGuest: budget.perGuest,
      perRoom: budget.perRoom,
      group: budget.group,
      edit: budget.edit,
      more: budget.more,
    }),
    request: model.section('request', 'Заявка на мероприятие', { title, description: intro, ...form }),
    gallery: model.section('gallery', 'Галерея мероприятий', {
      title: t('Площадки и события в RiverSide'),
      photos: eventGallery.map(({ src, alt }) => ({ src, alt: t(alt) })),
    }),
  };
}

export function beachContent(model: PageModel, locale: Locale) {
  const t = secondaryText(locale);
  const sessions = [
    { title: 'Дневной сеанс', time: '10:00–18:00', price: '2 500 ₽', reservation: 'С бронью шезлонга' },
    { title: 'Вечерние купания', time: '19:00–23:00', price: '800 ₽', reservation: 'Без брони шезлонга' },
  ];
  return {
    hero: model.section('hero', 'Обложка пляжа', {
      eyebrow: t('Летний RiverSide'),
      title: t('Пляж и бассейн'),
      photo: { src: beachCover, alt: t('Открытый бассейн и шезлонги на пляже RiverSide') },
      description: t('Купание, летняя терраса и отдых на берегу реки.'),
    }),
    visit: model.section('visit', 'Сеансы и правила бассейна', {
      title: t('Сеансы бассейна'),
      description: t('Уточните наличие свободных шезлонгов на выбранную дату по телефону.'),
      sessions: sessions.map(({ title, time, price, reservation }) => ({
        title: t(title),
        time,
        price,
        reservation: t(reservation),
      })),
      perGuest: t('за человека'),
      note: t(
        'Для гостей отеля посещение пляжа входит в стоимость проживания. Указанные цены действуют для остальных посетителей.'
      ),
      conditions: t('Правила посещения'),
      rules: [
        t('Пляж открыт летом. В бассейн допускаются гости от 18 лет. На входе нужно предъявить удостоверение личности.'),
        t(
          'Дневной сеанс проходит при температуре от +21 °C, вечерний — от +18 °C. Сеансы проводятся в погоду без осадков и сильного ветра.'
        ),
      ],
    }),
    gallery: model.section('gallery', 'Галерея пляжа', {
      title: t('Лето в RiverSide'),
      photos: beachGallery.map(({ src, alt }) => ({ src, alt: t(alt) })),
    }),
  };
}

export function offerContent(model: PageModel, locale: Locale, offer: (typeof offers)[number]) {
  const t = secondaryText(locale);
  const c = enquiryCopy[locale];
  const poster = 'artwork' in offer;
  const hero = model.section('hero', 'Обложка предложения', {
    eyebrow: t(offer.label),
    title: t(offer.title),
    description: t(offer.summary),
    button: t('Узнать подробности'),
    photo: poster
      ? { src: eventPhotos + 'banquet-champagne-tower.webp', alt: t('Пирамида из бокалов с шампанским на банкете') }
      : { src: offer.image, alt: t(offer.alt) },
  });
  const details =
    'details' in offer
      ? model.section('details', 'Описание и условия', {
          intro: offer.details.intro.map(t),
          heading: t(offer.details.heading),
          items: offer.details.items.map((item) => ({
            title: t(item.title),
            description: 'description' in item ? t(item.description) : undefined,
          })),
          booking: { title: t(offer.details.booking.title), paragraphs: offer.details.booking.paragraphs.map(t) },
        })
      : undefined;
  const info = !('details' in offer)
    ? model.section('details', 'Описание предложения', {
        paragraphs: content.extra[offer.slug].paragraphs.map(t),
        poster:
          poster && locale === 'ru'
            ? {
                src: offer.artwork.src,
                alt: 'Афиша новогодней ночи в стиле 90-х в RiverSide',
                title: 'Новый год 2027 в RiverSide',
              }
            : undefined,
        program: poster ? t('Программа и стоимость') : undefined,
      })
    : undefined;
  const request = model.section('request', 'Форма заявки', { title: c.title, description: c.description });
  return { hero, details, info, request };
}

export function contactsContent(model: PageModel, locale: Locale, page: ContentPage, shared?: SiteContacts) {
  const t = secondaryText(locale);
  const defaults = addressDefaults(locale);
  const registration = t('Реестровая запись гостиницы: С392026022945');
  const button = t('Открыть на Яндекс Картах');
  const content = {
    heading: heading(model, page),
    contacts: model.section('contacts', 'Адрес и контакты', {
      ...defaults,
      directions: t('В 10 минутах езды от центра города. На территории комплекса есть бесплатная парковка.'),
      registration,
      button,
      departments: [t('Комплекс и мероприятия'), t('Отель'), t('Банный комплекс')],
      email: t('Электронная почта'),
    }),
    form: model.section('form', 'Обратная связь', { title: contactCopy[locale].title }),
  };
  if (shared) {
    // Keep page-specific address overrides on older installations until a shared value changes.
    const { heading, contacts } = content;
    if (shared.city !== defaults.city) contacts.city = shared.city;
    if (shared.street !== defaults.street) contacts.street = shared.street;
    if (shared.registration !== site.registration) {
      const label = contacts.registration.includes(site.registration) ? contacts.registration : registration;
      contacts.registration = label.replace(site.registration, shared.registration);
    }
    if (shared.mapUrl !== site.mapUrl && contacts.button === button) contacts.button = shellText[locale].directions;
    if ((shared.city !== defaults.city || shared.street !== defaults.street) && heading.description === page.description) {
      heading.description = {
        ru: `Телефоны RiverSide, парковка и маршрут до отеля по адресу ${shared.address}.`,
        en: `RiverSide phone numbers, parking and directions to ${shared.address}.`,
        de: `Telefonnummern, Parkplätze und Anfahrt zum RiverSide, ${shared.address}.`,
        zh: `RiverSide 的电话、停车信息及前往${shared.address}的路线。`,
      }[locale];
    }
  }
  return content;
}

export function faqContent(model: PageModel, locale: Locale, page: ContentPage) {
  const t = secondaryText(locale);
  const intro = heading(model, page);
  questions.forEach(([q, a], index) => model.section('faq-' + index, q, { question: t(q), answer: t(a) }));
  // The rendered accordion and its FAQPage markup share the saved order.
  const items = model.layout.flatMap(block => {
    if (block.hidden || !isQuestion(block)) return [];
    const { question, answer } = block.fields;
    if (typeof question !== 'string' || typeof answer !== 'string') return [];
    return [{ id: block.id, question, answer }];
  });
  return { heading: intro, items };
}

export function offersContent(model: PageModel, locale: Locale, page: ContentPage) {
  return { heading: heading(model, page), offers: offerCards(model, locale) };
}

export function documentsContent(model: PageModel, locale: Locale, page: ContentPage, slug: keyof typeof content.pages) {
  const t = secondaryText(locale);
  const intro = heading(model, page);
  const source = content.pages[slug];
  const paragraphs = source.text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  if (paragraphs[0] === source.title) paragraphs.shift();
  const groups =
    slug === 'pravovaya-informacziya'
      ? documentGroups.map((group, i) =>
          model.section('documents-' + i, group.name, {
            name: t(group.name),
            labels: group.labels.map(t),
            policy: i === 0 && locale !== 'ru' ? hotelPolicies[locale] : undefined,
          })
        )
      : [];
  const body = groups.length
    ? []
    : localizedHelpBody(slug, locale, paragraphs).map((text, i) =>
        model.section('paragraph-' + i, 'Абзац ' + (i + 1), { text })
      );
  const links =
    slug === 'help'
      ? model.section('links', 'Ссылки', {
          labels: helpEntries.map((entry) => t(content.pages[entry.slug].title)),
          rules: t('Правила посещения'),
          legal: t('Правовая информация'),
        })
      : undefined;
  const footer = helpEntries.some((entry) => entry.slug === slug)
    ? model.section('footer', 'Контакты', { beach: t('Пляж и бассейн') })
    : undefined;
  return { heading: intro, paragraphs, groups, body, links, footer };
}
