import { localizedPath, pathWithoutLocale, type Locale } from '@/lib/locales';
import { secondaryText } from '@/lib/secondary-text';
import { site } from '@/lib/site';
import content from '@/data/content.json';
import { bathWebsite } from './activity-tags';

export const uploads = '/riverside/wp-content/uploads/';
const foodPhotos = '/media/figma/food/';
export const eventPhotos = '/media/figma/events/';

export const sitePhotos = {
  aerial: `${uploads}2023/06/dji_0053-scaled.webp`,
  hall: `${eventPhotos}banquet-hall.webp`,
  beach: `${uploads}2021/07/d34a8917-1.webp`,
  wedding: '/media/events/wedding-floral-pavilion.webp',
  terrace: `${eventPhotos}venue-terrace.webp`,
  food: `${foodPhotos}lobby-01.webp`,
  buffet: `${foodPhotos}buffet.webp`,
  pool: `${uploads}2023/06/18c78974-a722-4efb-bf36-14b0d8d2fd4a-scaled.jpg`,
};

export { bathWebsite };
export const mapDirections = site.mapUrl;

const diningPhone = { label: '99-15-99', href: site.phoneHref };

export const foods = [
  {
    id: 'buffet',
    name: 'Рум-сервис',
    photos: [{ src: sitePhotos.buffet, alt: 'Блюда буфета Суворовской бани' }],
    copy: 'Буфет с блюдами русской кухни расположен в общественной Суворовской бане на территории комплекса.',
    details: [
      'Закажите еду во время посещения бани.',
      'Возьмите блюда навынос.',
      'Оформите доставку в номер отеля.',
    ],
    phone: { label: '66-30-03', href: 'tel:+74012663003' },
  },
  {
    id: 'lobby',
    name: 'Лобби-бар и летняя терраса',
    photos: [
      { src: sitePhotos.food, alt: 'Столики и кресла в лобби-баре RiverSide' },
      { src: '/media/food/lobby-summer-terrace.webp', alt: 'Летняя терраса лобби-бара' },
    ],
    copy: 'Летом лобби-бар работает как кафе с открытой террасой. Здесь можно перекусить или заказать напитки, не покидая территорию отеля.',
    details: [
      'Каждое утро подаём завтрак с 7:00 до 11:00.',
      'Летом сервируем шведский стол с выбором блюд.',
      'Зимой выберите завтрак из сет-меню при заселении.',
    ],
    phone: diningPhone,
  },
  {
    id: 'meals',
    name: 'Комплексные обеды',
    photos: [{ src: `${foodPhotos}set-meals.webp`, alt: 'Салат, суп, горячее блюдо и напиток' }],
    copy: 'Обеды и ужины можно согласовать заранее для гостей отеля или группы. Администратор подскажет варианты меню и условия заказа.',
    phone: diningPhone,
  },
];

export const hotelOffers: { title: string; note?: string }[] = [
  {
    title: 'Скидка 20% на посещение Суворовской бани',
  },
  {
    title: 'Аромапарение в подарок при посещении номерных бань',
    note: 'По предварительной записи.',
  },
];

const decemberOffer = {
  slug: 'korporativy-v-dekabre',
  title: 'Корпоративы в декабре: два формата вашего праздника',
  summary: 'Сборный корпоратив в стиле 90-х или индивидуальный праздник в банкетном комплексе RiverSide.',
  image: '/media/offers/december-banquet.webp',
  alt: 'Банкетный зал с ёлкой и праздничной сервировкой',
  label: 'От 4 500 ₽ за гостя',
  details: {
    intro: [
      'Декабрь — время подводить итоги года, благодарить команду и отмечать достижения вместе.',
      'Предлагаем заранее позаботиться о праздничном вечере и выбрать формат, который подойдёт именно вашей компании.',
    ],
    heading: 'Два варианта организации корпоратива',
    items: [
      {
        title: 'Сборный корпоратив в стиле 90-х',
        description: 'Идеальный формат для небольших компаний и отдельных отделов. Яркая тематическая программа, атмосфера любимой эпохи и возможность провести незабываемый вечер в компании коллег. Вы можете присоединиться к общему празднику своей командой.',
      },
      {
        title: 'Индивидуальный корпоратив',
        description: 'Банкетный комплекс полностью в вашем распоряжении. Вы сами выбираете сценарий вечера, музыку, развлекательную программу и детали мероприятия, чтобы создать праздник в соответствии с вашими пожеланиями.',
      },
    ],
    booking: {
      title: 'Стоимость и бронирование',
      paragraphs: [
        'Стоимость — от 4 500 ₽ на человека.',
        'Количество свободных дат ограничено. Выбирайте подходящий формат и бронируйте дату заранее, чтобы встретить завершение года ярко и в хорошей компании!',
      ],
    },
  },
} as const;

const weddingOffer = {
  slug: 'svadebnyj-paket',
  title: 'Свадебный пакет «Всё включено» в RiverSide',
  summary: 'Номер для молодожёнов и торжество в банкетном комплексе RiverSide.',
  image: '/media/offers/wedding-suite-window.webp',
  alt: 'Невеста с букетом у окна гостиничного номера',
  imagePosition: '78% center',
  label: 'От 25 гостей',
  details: {
    intro: [
      'Самый важный день хочется прожить без спешки и лишних забот.',
      'Мы собрали для вас идеальный свадебный формат — всё в одном месте и по выгодной цене.',
    ],
    heading: 'В свадебный пакет входит',
    items: [
      { title: 'Номер в отеле для молодожёнов' },
      {
        title: 'Посещение SPA на 3 часа',
        description: 'Время для отдыха и перезагрузки.',
      },
      { title: 'Торжество в банкетном комплексе RiverSide' },
    ],
    booking: {
      title: 'Условия бронирования',
      paragraphs: ['Предложение действует при условии предварительного бронирования от 25 персон.'],
    },
  },
} as const;

const banquetOffer = {
  slug: 'speczialnoe-predlozhenie',
  title: 'Ваш повод для праздника',
  summary: 'Банкетное меню, обслуживание и зал в одном предложении RiverSide.',
  image: sitePhotos.hall,
  alt: 'Накрытые столы в банкетном зале RiverSide',
  label: 'Банкетное предложение',
} as const;

const currentOffers = [weddingOffer, banquetOffer] as const;

export const bathOffer = {
  href: '/hotel/#hotel-bath',
  title: hotelOffers[0].title,
  label: 'Для гостей отеля',
  summary: 'Во время проживания в RiverSide можно посетить русскую парную со скидкой.',
  image: '/media/spa/suvorov-bath.webp',
  alt: 'Парная Суворовской бани',
};

export const featuredOffers = [
  ...currentOffers.map(({ slug, title, summary, image, alt, label }) => ({
    href: `/${slug}/`, title, summary, label,
    image: slug === weddingOffer.slug ? '/media/offers/wedding-suite-portrait.webp' : image,
    alt: slug === weddingOffer.slug ? 'Невеста в белом халате на кровати в отеле' : alt,
  })),
  bathOffer,
];

const archivedOffers = [
  decemberOffer,
  {
    slug: 'novyj-god-2027',
    title: 'Новый год 2027',
    summary: 'Новогодняя ночь в стиле 90-х, праздничная программа и танцы.',
    image: `${eventPhotos}new-year-2027-cover.jpg`,
    artwork: { src: `${eventPhotos}new-year-2027-poster.png`, width: 1121, height: 793 },
    label: '31 декабря',
    document: `${uploads}2026/10/novogodnyaya-noch-2027_-za-17000.pdf`,
  },
] as const;

// Keep the originals in the CMS catalog, including their reserved addresses.
export const offers = [...currentOffers, ...archivedOffers] as const;
const archivedPaths = new Set(archivedOffers.map(({ slug }) => `/${slug}/`));

export function isArchivedOffer(path: string) {
  const pathname = pathWithoutLocale(path.split(/[?#]/, 1)[0]);
  return archivedPaths.has(pathname.endsWith('/') ? pathname : pathname + '/');
}

export const helpEntries = [
  { slug: 'sposoby-oplaty', description: 'Информация для гостей комплекса RiverSide о способах оплаты услуг и заказов.' },
  { slug: 'kak-oformit-zakaz', description: 'Порядок оформления заказа и справочная информация для гостей комплекса RiverSide.' },
] as const;

export const questions = [
  ['Где находится комплекс RiverSide и сколько ехать до центра?', 'Комплекс находится в Калининграде, на Ялтинской улице, 20А. Поездка до центра города занимает около 10 минут.'],
  ['Есть ли у RiverSide бесплатная парковка?', 'Да, для гостей комплекса предусмотрена бесплатная парковка на территории.'],
  ['Как забронировать номер в отеле?', 'Выберите даты и количество гостей в форме бронирования. Актуальные цены и доступность показывает TravelLine. Получить помощь с выбором номера можно по телефону +7 (4012) 66-30-20.'],
  ['Когда подают завтрак?', 'Завтраки подают с 7:00 до 11:00 за дополнительную плату. Условия питания и включённые услуги зависят от выбранного тарифа.'],
  ['Можно ли заселиться раньше или оставить багаж?', 'Раннее заселение возможно, если номер уже готов. Вещи можно оставить у администратора до заезда и после выезда.'],
  ['Где в отеле набрать питьевую воду?', 'На каждом этаже есть кулер с горячей и холодной водой.'],
  ['Можно ли заказать экскурсию или арендовать автомобиль?', 'Администратор отеля подскажет, как забронировать экскурсию и арендовать автомобиль во время проживания.'],
  ['Какие бани есть в RiverSide?', 'На территории комплекса есть общественная и номерные бани. Программы и условия бронирования указаны на сайте Суворовской бани.'],
  ['Можно ли взять еду с собой или заказать в номер?', 'Буфет Суворовской бани готовит блюда навынос. Там же можно заказать доставку в номер отеля. Меню и время доставки уточняйте у администратора.'],
  ['Как работает пляж и бассейн?', 'Пляж открыт летом с учётом погоды. Для гостей отеля посещение пляжа входит в стоимость проживания, остальные посетители оплачивают вход. Для дневного сеанса шезлонг бронируют заранее. В бассейн допускаются гости от 18 лет с документом. Дневной сеанс — 10:00–18:00, вечерний — 19:00–23:00.'],
  ['Что входит в аренду банкетного комплекса?', 'Гостям доступны банкетный зал, застеклённая беседка на берегу реки и открытая веранда. Условия, меню и итоговую стоимость менеджер согласует индивидуально.'],
  ['Можно ли приехать с детьми?', 'В отеле есть семейные номера. Детских кроваток ограниченное количество, поэтому их нужно резервировать заранее.'],
  ['Как организовать свадьбу или конференцию?', 'Оставьте заявку на странице мероприятий или позвоните банкетному менеджеру по телефону +7 (4012) 99-15-99. В комплексе доступны несколько пространств для выездных церемоний и деловых мероприятий.'],
];

export type ContentPage = {
  path: string;
  title: string;
  description: string;
  image?: string;
};

export const contentPages: ContentPage[] = [
  { path: '/gallery/', title: 'Фотогалерея', description: 'Фотографии номеров, СПА-зоны, пляжа и банкетных площадок RiverSide в Калининграде.' },
  { path: '/events/', title: 'Банкеты и мероприятия', description: 'Банкетный зал, беседка и веранда на берегу реки в Калининграде для свадьбы, праздника или конференции.', image: sitePhotos.wedding },
  { path: '/river-beach/', title: 'Пляж и бассейн', description: 'Летняя площадка RiverSide в Калининграде с открытыми бассейнами, шезлонгами, террасой и лобби-баром.', image: sitePhotos.pool },
  { path: '/akczii/', title: 'Спецпредложения', description: 'Свадебный пакет и банкетные предложения в RiverSide.', image: weddingOffer.image },
  ...offers.map((offer) => ({
    path: `/${offer.slug}/`, title: offer.title, description: offer.summary,
    image: 'artwork' in offer ? offer.artwork.src : offer.image,
  })),
  { path: '/faq/', title: 'Вопросы и ответы', description: 'Ответы на вопросы о бронировании RiverSide, завтраках, парковке, банях, пляже и организации мероприятий.' },
  { path: '/contacts/', title: 'Контакты и как добраться', description: 'Телефоны RiverSide, адрес отеля на Ялтинской улице, парковка и маршрут на карте Калининграда.', image: sitePhotos.aerial },
  { path: '/pravovaya-informacziya/', title: 'Правовая информация', description: 'Документы отеля RiverSide и ООО «Пицарита», правила проживания, договор оферты и выписка из реестра.' },
  { path: '/help/', title: 'Справочная информация', description: 'Способы оплаты и оформление заказа в RiverSide.' },
  ...helpEntries.map(({ slug, description }) => ({ path: `/help/${slug}/`, title: content.pages[slug].title, description })),
];

export function getLocalizedContentPage(slug: string[], locale: Locale) {
  const path = `/${slug.join('/')}/`;
  const page = contentPages.find((entry) => entry.path === path);
  if (!page || locale === 'ru') return page;
  const t = secondaryText(locale);
  return { ...page, path: localizedPath(page.path, locale), title: t(page.title), description: t(page.description) };
}
