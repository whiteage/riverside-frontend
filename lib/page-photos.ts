import content from '@/data/content.json';
import resort from '@/public/resort-map/content.json';
import { bathWebsite, featuredOffers, foods, offers, sitePhotos as photo, uploads } from './content-pages';

export const homePoster = '/riverside/video/home-opening-5c81ab8e.webp';
export const hotelCover = '/media/hotel/hero-balcony.webp';
export const beachCover = '/media/gallery/outdoor-pool-panorama.webp';
export const heroImages = [
  '/media/hotel/hero-river-view.webp',
  '/media/hotel/hero-classic-room.webp',
];

export const servicePhotos = {
  beach: '/media/hotel/beach-pool.webp',
  cafe: '/media/hotel/summer-cafe.webp',
  spa: '/media/spa/hotel-hammam.webp',
  bath: '/media/spa/suvorov-bath.webp',
};

export const homeSections = [
  { key: 'hotel', href: '/hotel/', image: '/media/figma/rooms/suite-river-cover.webp' },
  { key: 'bath', href: bathWebsite, image: servicePhotos.bath },
  { key: 'events', href: '/events/', image: `${uploads}2022/10/4b1a6245-scaled.jpg` },
  { key: 'beach', href: '/river-beach/', image: beachCover },
] as const;

export const homeCovers: Partial<Record<string, { image: string; mobileImage?: string; alt: string }>> = {
  '/svadebnyj-paket/': {
    image: '/media/offers/riverside-wedding-window.webp',
    alt: 'Утро невесты у панорамного окна RiverSide',
    mobileImage: '/media/offers/riverside-wedding-portrait.webp',
  },
};

export const roomGallery = content.rooms.map((room) => ({ room, src: room.images[1] ?? room.images[0] }));
export const spaGallery = [
  { src: `${uploads}2024/10/dsc04743-scaled.jpg`, alt: 'Шезлонги у круглой купели' },
  { src: `${uploads}2024/10/dsc04757-scaled.jpg`, alt: 'Мозаичная парная хаммама' },
  { src: `${uploads}2024/10/dsc04770-scaled.jpg`, alt: 'Деревянные полки в сауне' },
];

export const venues = [
  { id: 'hall', image: '/media/events/banquet-hall-interior.webp', alt: 'Круглые столы с тёмными скатертями в светлом зале с подвесными растениями', title: 'Банкетный зал', advantage: 'Конференции и деловые мероприятия', description: 'Зал для свадеб, корпоративов и конференций. Наличие нужного оборудования уточните у менеджера.' },
  { id: 'pavilion', image: '/media/events/glass-pavilion-interior.webp', alt: 'Накрытые столы у панорамных окон с видом на реку', title: 'Стеклянная беседка у реки', advantage: 'Панорамный вид на реку', description: 'Камерная площадка с панорамным видом на реку.' },
  { id: 'terrace', image: photo.terrace, alt: 'Открытая веранда RiverSide', title: 'Открытая веранда', advantage: 'На свежем воздухе', description: 'Веранда с ротанговой мебелью для отдыха, общения и интерактивных программ.' },
] as const;

const galleryPhotos = '/media/events/gallery/';
export const eventGallery = [
  { src: `${galleryPhotos}river-view-table.webp`, alt: 'Стол с розовыми цветами и янтарными бокалами у окон с видом на реку', thumbnailPosition: '50% 70%' },
  { src: `${galleryPhotos}round-table-flowers.webp`, alt: 'Круглый стол с весенними цветами и голубой сервировкой' },
  { src: `${galleryPhotos}wedding-sparks.webp`, alt: 'Молодожёны у арки из белых цветов в свете искр' },
  { src: `${galleryPhotos}wedding-welcome.webp`, alt: 'Гости встречают молодожёнов в банкетном зале' },
];

const beachHighlights = [
  { src: photo.beach, alt: 'Настил и шезлонги под зонтами на пляже RiverSide' },
  { src: photo.pool, alt: 'Бассейн с надувным фламинго и летним напитком у бортика' },
  { src: photo.aerial, alt: 'Бассейн, корпуса отеля и набережная с высоты' },
];
export const beachGallery = [
  ...beachHighlights,
  ...content.gallery.flatMap(({ src, cat, alt }) =>
    cat === 'beach' && alt && !beachHighlights.some((featured) => featured.src === src) ? [{ src, alt }] : []
  ),
];

// Use the originals in the image sitemap, not the responsive /_next/image variants.
const photosByPage = new Map<string, string[]>([
  ['/map/', resort.locations.flatMap(({ media }) => media.map(({ webp }) => '/resort-map/' + webp.split('?')[0]))],
  ['/', [
    homePoster, ...homeSections.map(({ image }) => image),
    ...featuredOffers.flatMap(({ href, image }) => {
      const cover = homeCovers[href];
      return cover?.mobileImage ? [cover.image, cover.mobileImage] : [cover?.image ?? image];
    }),
  ]],
  ['/hotel/', [
    hotelCover, ...heroImages, ...content.rooms.map(({ images }) => images[0]),
    ...Object.values(servicePhotos), ...foods.flatMap(({ photos }) => photos.map(({ src }) => src)),
  ]],
  ['/gallery/', [...roomGallery, ...spaGallery].map(({ src }) => src)],
  ['/events/', [photo.wedding, ...venues.map(({ image }) => image), ...eventGallery.map(({ src }) => src)]],
  ['/river-beach/', [beachCover, ...beachGallery.map(({ src }) => src)]],
  ['/akczii/', featuredOffers.map(({ image }) => image)],
]);
for (const room of content.rooms) photosByPage.set(`/hotel/${room.slug}/`, room.images);
for (const offer of offers) photosByPage.set(`/${offer.slug}/`, [offer.image]);

export function pagePhotos(path: string) {
  return [...new Set(photosByPage.get(path))];
}
