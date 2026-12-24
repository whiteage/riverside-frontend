import content from '@/data/content.json';
import type { Picture } from '@/content/layout';
import { roomTitleForLocale } from '@/lib/room-titles';
import type { Locale } from '@/lib/locales';

export type Room = (typeof content.rooms)[number] & {
  starter?: string;
  locale?: Locale;
  cover?: Picture;
  gallery?: Picture[];
  seoTitle?: string;
  seoDescription?: string;
};

export function roomGuests({ maxGuests }: Room, locale: Locale) {
  return {
    ru: maxGuests === 1 ? '1 гость' : `До ${maxGuests} гостей`,
    en: maxGuests === 1 ? '1 guest' : `Up to ${maxGuests} guests`,
    de: maxGuests === 1 ? '1 Gast' : `Bis zu ${maxGuests} Gäste`,
    zh: `最多入住 ${maxGuests} 人`,
  }[locale];
}

const hotelMinimum = Math.min(...content.rooms.map((room) => room.priceFrom));

export function roomPriceFrom(locale: Locale, room?: Pick<Room, 'priceFrom'>) {
  const price = new Intl.NumberFormat(locale, {
    style: 'currency', currency: 'RUB', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0,
  }).format(room?.priceFrom ?? hotelMinimum);

  return { ru: `От ${price}`, en: `From ${price}`, de: `Ab ${price}`, zh: `${price} 起` }[locale];
}

export function roomRate(locale: Locale, room?: Room) {
  const rate = roomPriceFrom(locale, room);
  return {
    ru: `${rate} за ночь`,
    en: `${rate} per night`,
    de: `${rate} pro Nacht`,
    zh: `每晚 ${rate}`,
  }[locale];
}

const twinBeds = { en: 'Two single beds', de: 'Zwei Einzelbetten', zh: '两张单人床' };
const doubleBed = { en: 'Double bed', de: 'Doppelbett', zh: '一张双人床' };
const flexibleBeds = { en: 'A double bed or two single beds', de: 'Ein Doppelbett oder zwei Einzelbetten', zh: '一张双人床或两张单人床' };

type RoomTranslation = [beds: string, features: string, description: string];

const roomTranslations: Record<Exclude<Locale, 'ru'>, Record<string, RoomTranslation>> = {
  en: {
    standart: [twinBeds.en, 'Courtyard view · Mini fridge', 'The beds can be joined on request. The room has a desk, a mini fridge and a fan.'],
    uluchshennyy: [doubleBed.en, 'Courtyard view · Safe', 'The room has a work area, a fridge and a fan. The bathroom has a shower and a hairdryer.'],
    komfort: [twinBeds.en, 'Air conditioning · Safe', 'The beds can be joined on request. There is a work area and a spacious bathroom with a shower.'],
    'junior-suite': [twinBeds.en, 'Chair bed · Air conditioning', 'The lounge has a desk and a fridge. The beds in the sleeping area can be joined on request.'],
    'junior-suite-2': [doubleBed.en, 'Sofa bed · Air conditioning', 'The sleeping area and the lounge each have a TV. The lounge also has a desk and a fridge.'],
    'junior-suite-3': [flexibleBeds.en, 'Two rooms · Sofa bed', 'The bedroom is separate from the lounge. The suite has air conditioning, two TVs and a mini fridge.'],
    'suite-river': [flexibleBeds.en, 'Terrace · Sofa bed', 'The sleeping and living areas share one room. The river-view terrace may be open or enclosed.'],
    'family-suite': ['Two double beds', 'Four rooms · Balcony', 'Both lounges have sofa beds. The suite has two separate bedrooms, air conditioning and a safe.'],
  },
  de: {
    standart: [twinBeds.de, 'Hofblick · Minikühlschrank', 'Auf Wunsch stellen wir die Betten zusammen. Zur Ausstattung gehören ein Schreibtisch, ein Minikühlschrank und ein Ventilator.'],
    uluchshennyy: [doubleBed.de, 'Hofblick · Safe', 'Das Zimmer hat einen Arbeitsbereich, einen Kühlschrank und einen Ventilator. Im Bad gibt es eine Dusche und einen Haartrockner.'],
    komfort: [twinBeds.de, 'Klimaanlage · Safe', 'Auf Wunsch stellen wir die Betten zusammen. Es gibt einen Arbeitsbereich und ein geräumiges Bad mit Dusche.'],
    'junior-suite': [twinBeds.de, 'Schlafsessel · Klimaanlage', 'Im Wohnbereich stehen ein Schreibtisch und ein Kühlschrank. Auf Wunsch stellen wir die Betten zusammen.'],
    'junior-suite-2': [doubleBed.de, 'Schlafsofa · Klimaanlage', 'Schlaf- und Wohnbereich haben jeweils einen Fernseher. Im Wohnbereich gibt es auch einen Schreibtisch und einen Kühlschrank.'],
    'junior-suite-3': [flexibleBeds.de, 'Zwei Zimmer · Schlafsofa', 'Schlafzimmer und Wohnzimmer sind getrennt. Die Suite hat eine Klimaanlage, zwei Fernseher und einen Minikühlschrank.'],
    'suite-river': [flexibleBeds.de, 'Terrasse · Schlafsofa', 'Schlaf- und Wohnbereich liegen in einem Raum. Die Terrasse mit Flussblick ist je nach Suite offen oder geschlossen.'],
    'family-suite': ['Zwei Doppelbetten', 'Vier Zimmer · Balkon', 'Beide Wohnzimmer haben je ein Schlafsofa. Die Suite bietet zwei separate Schlafzimmer, eine Klimaanlage und einen Safe.'],
  },
  zh: {
    standart: [twinBeds.zh, '庭院景观 · 迷你冰箱', '可应要求将两张床拼在一起。客房配有书桌、迷你冰箱和风扇。'],
    uluchshennyy: [doubleBed.zh, '庭院景观 · 保险箱', '客房设有办公区，配备冰箱和风扇。浴室配有淋浴间和吹风机。'],
    komfort: [twinBeds.zh, '空调 · 保险箱', '可应要求将两张床拼在一起。客房设有办公区和带淋浴间的宽敞浴室。'],
    'junior-suite': [twinBeds.zh, '折叠沙发椅床 · 空调', '起居区配有书桌和冰箱。睡眠区的两张床可应要求拼在一起。'],
    'junior-suite-2': [doubleBed.zh, '沙发床 · 空调', '睡眠区和起居区各有一台电视，起居区还配有书桌和冰箱。'],
    'junior-suite-3': [flexibleBeds.zh, '两间房 · 沙发床', '卧室与客厅相互独立。套房配有空调、两台电视和迷你冰箱。'],
    'suite-river': [flexibleBeds.zh, '露台 · 沙发床', '睡眠区和起居区位于同一房间内。河景露台有开放式和封闭式两种。'],
    'family-suite': ['两张双人床', '四间房 · 阳台', '两间客厅各有一张沙发床。套房设有两间独立卧室，配有空调和保险箱。'],
  },
};

export function localizedRoom(room: Room, locale: Locale): Room {
  if (room.locale === locale) return room;
  const translated = locale === 'ru' ? undefined : roomTranslations[locale][room.slug];
  if (!translated) return room;
  const [beds, features, description] = translated;
  return { ...room, title: roomTitleForLocale(locale, room), beds, features, description };
}

export const roomLabels = {
  ru: {
    details: 'Подробнее',
    book: 'Забронировать',
    eyebrow: 'Номер отеля RiverSide', about: 'О номере', area: 'Площадь', squareMetres: 'м²',
    occupancy: 'Размещение', beds: 'Кровати', features: 'Особенности', rate: 'Стоимость',
    terms: 'Цена указана за номер для двоих. Стоимость и условия завтрака зависят от дат, числа гостей и тарифа.',
    dates: 'Выбрать даты', allRooms: 'Все номера', photos: 'Фотографии номера',
    metaTitle: (title: string) => `Номер «${title}» в Калининграде — отель RiverSide`,
    metaDescription: (title: string, area: string, guests: string, beds: string, features: string) =>
      `«${title}» в отеле RiverSide, Калининград. ${area} м², ${guests.toLowerCase()}. ${beds}, ${features.toLowerCase().replace(' · ', ' и ')}. Фото номера, цены и бронирование.`,
  },
  en: {
    details: 'Details',
    book: 'Book',
    eyebrow: 'RiverSide Hotel room', about: 'About the room', area: 'Room size', squareMetres: 'm²',
    occupancy: 'Occupancy', beds: 'Beds', features: 'Features', rate: 'Rate',
    terms: 'The starting rate is for two guests. Prices and breakfast options depend on dates, occupancy and rate plan.',
    dates: 'Choose dates', allRooms: 'All rooms', photos: 'Room photos',
    metaTitle: (title: string) => `${title} at RiverSide Hotel, Kaliningrad`,
    metaDescription: (title: string, area: string, guests: string, beds: string, features: string) =>
      `${title} at RiverSide Hotel in Kaliningrad. ${area} m², ${guests.toLowerCase()}. ${beds}, ${features.toLowerCase().replace(' · ', ' and ')}. See photos, check rates and book directly.`,
  },
  de: {
    details: 'Details',
    book: 'Buchen',
    eyebrow: 'Zimmer im Hotel RiverSide', about: 'Über das Zimmer', area: 'Zimmergröße', squareMetres: 'm²',
    occupancy: 'Belegung', beds: 'Betten', features: 'Ausstattung', rate: 'Preis',
    terms: 'Der Einstiegspreis gilt für zwei Gäste. Preis und Frühstücksoptionen hängen von Reisedaten, Gästezahl und Tarif ab.',
    dates: 'Reisedaten wählen', allRooms: 'Alle Zimmer', photos: 'Zimmerfotos',
    metaTitle: (title: string) => `${title} im Hotel RiverSide in Kaliningrad`,
    metaDescription: (title: string, area: string, guests: string, beds: string, features: string) =>
      `${title} im Hotel RiverSide in Kaliningrad. ${area} m². ${guests}. ${beds}, ${features.replace(' · ', ' und ')}. Fotos und Preise ansehen und direkt buchen.`,
  },
  zh: {
    details: '查看详情',
    book: '预订',
    eyebrow: 'RiverSide 酒店客房', about: '客房介绍', area: '客房面积', squareMetres: '平方米',
    occupancy: '入住人数', beds: '床型', features: '客房特色', rate: '房价',
    terms: '起价为两人入住一间客房的价格。实际房价和早餐安排取决于入住日期、人数及所选房价方案。',
    dates: '选择入住日期', allRooms: '全部客房', photos: '客房照片',
    metaTitle: (title: string) => `${title} | 加里宁格勒 RiverSide 酒店`,
    metaDescription: (title: string, area: string, guests: string, beds: string, features: string) =>
      `加里宁格勒 RiverSide 酒店${title}，面积 ${area} 平方米，${guests}。${beds}、${features.replace(' · ', '、')}。查看房间照片、价格并直接预订。`,
  },
};

export const hotelLabels = {
  ru: {
    home: 'Главная', hotel: 'Отель', river: 'на берегу реки',
    title: 'Номера и цены отеля RiverSide в Калининграде',
    description: 'Отель RiverSide в Калининграде на берегу реки. Сравните номера, посмотрите фотографии и проверьте свободные даты.',
    intro: 'Отдых у воды рядом с центром Калининграда.',
    heroAlt: 'Терраса отеля с шезлонгами над рекой',
    slideshowAlts: ['Застеклённая гостиная с видом на Преголю', 'Светлый номер с двуспальной кроватью'],
    overview: 'Отдых на берегу Преголи',
    overviewDescription: 'В RiverSide можно остановиться на выходные или на время деловой поездки. Летом на территории работает пляж с открытым бассейном, а в отеле круглый год доступны хаммам и финская сауна.',
    advantages: [['57 номеров', '8 категорий'], ['10 минут', 'на автомобиле до центра'], ['Пляж', 'открытый бассейн летом'], ['SPA', 'хаммам и финская сауна']],
    book: 'Забронировать номер',
    rooms: 'Номера RiverSide', categories: 'Цены указаны за ночь для двоих. Выберите даты, чтобы узнать точную стоимость в TravelLine.',
  },
  en: {
    home: 'Home', hotel: 'Hotel', river: 'by the river',
    title: 'RiverSide Hotel in Kaliningrad — rooms and booking',
    description: 'Compare rooms at RiverSide Hotel on the river in Kaliningrad. View photos and check availability.',
    intro: 'A riverside stay close to central Kaliningrad.',
    heroAlt: 'Hotel terrace with sun loungers above the river',
    slideshowAlts: ['Glazed lounge overlooking the Pregolya', 'Bright hotel room with a double bed'],
    overview: 'A stay on the banks of the Pregolya',
    overviewDescription: 'Stay at RiverSide for a weekend break or a business trip. The resort has a beach with an outdoor pool in summer, and the hotel’s hammam and Finnish sauna are open year-round.',
    advantages: [['57 rooms', '8 categories'], ['10 minutes', 'by car to the city centre'], ['Beach', 'outdoor pool in summer'], ['Spa', 'hammam and Finnish sauna']],
    book: 'Book a room',
    rooms: 'Rooms at RiverSide', categories: 'Rates are per night for two guests. Choose your dates to see the exact price in TravelLine.',
  },
  de: {
    home: 'Startseite', hotel: 'Hotel', river: 'am Fluss',
    title: 'Hotel RiverSide in Kaliningrad — Zimmer und Buchung',
    description: 'Zimmer im Hotel RiverSide am Fluss in Kaliningrad vergleichen, Fotos ansehen und Verfügbarkeit prüfen.',
    intro: 'Erholung am Fluss nahe dem Zentrum von Kaliningrad.',
    heroAlt: 'Hotelterrasse mit Liegen über dem Fluss',
    slideshowAlts: ['Verglaster Loungebereich mit Blick auf den Pregel', 'Helles Hotelzimmer mit Doppelbett'],
    overview: 'Eine Auszeit am Pregel',
    overviewDescription: 'RiverSide ist ein Ort für den Wochenendtrip und die Geschäftsreise. Im Sommer gibt es einen Strand mit Außenpool. Das Hamam und die finnische Sauna im Hotel sind ganzjährig geöffnet.',
    advantages: [['57 Zimmer', '8 Kategorien'], ['10 Minuten', 'mit dem Auto ins Zentrum'], ['Strand', 'Außenpool im Sommer'], ['Spa', 'Hamam und finnische Sauna']],
    book: 'Zimmer buchen',
    rooms: 'Zimmer im RiverSide', categories: 'Preise pro Nacht für zwei Gäste. Wählen Sie Ihre Reisedaten, um den genauen Preis bei TravelLine zu sehen.',
  },
  zh: {
    home: '首页', hotel: '酒店', river: '坐落于河畔',
    title: '加里宁格勒 RiverSide 酒店 · 客房与预订',
    description: '比较加里宁格勒河畔 RiverSide 酒店的房型，查看照片和可预订日期。',
    intro: '在加里宁格勒市中心附近享受河畔时光。',
    heroAlt: '河畔酒店露台上的躺椅',
    slideshowAlts: ['可俯瞰普列戈利亚河的玻璃休息区', '带双人床的明亮客房'],
    overview: '普列戈利亚河畔的休憩地',
    overviewDescription: '无论周末度假还是商务出行，都可以入住 RiverSide。园区的沙滩和室外泳池在夏季开放，酒店的土耳其浴室和芬兰桑拿全年开放。',
    advantages: [['57 间客房', '8 种房型'], ['10 分钟', '驾车前往市中心'], ['沙滩', '夏季开放室外泳池'], ['水疗', '土耳其浴室和芬兰桑拿']],
    book: '预订客房',
    rooms: 'RiverSide 酒店客房', categories: '所示价格为两人入住一晚的房价。请选择日期，在 TravelLine 查看准确价格。',
  },
};
