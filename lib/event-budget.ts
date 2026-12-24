import type { SeatingLimits } from './event-quote';

export const maximumQuoteGuests = 500;

export type EventRate = {
  key: string;
  enabled: boolean;
  ru: string;
  en?: string | null;
  de?: string | null;
  zh?: string | null;
  short?: string | null;
  basis: 'guest' | 'room' | 'group';
  price: number;
  discount: number;
  guestsPerRoom: number;
  hallCapacity?: number;
};

export type EventPricing = {
  formats: EventRate[];
  services: EventRate[];
  initialGuests: number;
  guestLimit: number;
  pavilionCapacity: number;
  terraceCapacity: number;
  seatingLimits?: SeatingLimits;
};

const base = { enabled: true, discount: 0, guestsPerRoom: 4, basis: 'guest' } as const;
export const defaultPricing: EventPricing = {
  initialGuests: 40,
  guestLimit: maximumQuoteGuests,
  pavilionCapacity: 30,
  terraceCapacity: 0,
  formats: [
    { ...base, key: 'Свадьба', ru: 'Свадьба', en: 'Wedding', de: 'Hochzeit', zh: '婚礼', price: 5500, hallCapacity: 70 },
    {
      ...base,
      key: 'Корпоративное мероприятие',
      ru: 'Корпоратив',
      en: 'Corporate event',
      de: 'Firmenfeier',
      zh: '企业活动',
      price: 5500,
      hallCapacity: 70,
    },
    {
      ...base,
      key: 'День рождения',
      ru: 'День рождения',
      en: 'Birthday',
      de: 'Geburtstag',
      zh: '生日聚会',
      price: 5500,
      hallCapacity: 70,
    },
    {
      ...base,
      key: 'Конференция',
      ru: 'Конференция',
      en: 'Conference',
      de: 'Konferenz',
      zh: '商务会议',
      price: 3500,
      hallCapacity: 90,
    },
  ],
  services: [
    { ...base, key: 'corkage', ru: 'Пробковый сбор', en: 'Corkage fee', de: 'Korkgeld', zh: '开瓶费', price: 500 },
    {
      ...base,
      key: 'hotel',
      ru: 'Размещение гостей в отеле',
      short: 'Отель RiverSide',
      en: 'Hotel rooms for guests',
      de: 'Hotelzimmer für Gäste',
      zh: '宾客酒店住宿',
      basis: 'room',
      price: 3000,
      discount: 15,
    },
    {
      ...base,
      key: 'baths',
      ru: 'Второй день в Суворовских банях',
      short: 'Суворовские бани',
      en: 'Second day at Suvorov Bathhouse',
      de: 'Zweiter Tag im Suworow-Badehaus',
      zh: '次日前往苏沃洛夫浴场',
      basis: 'group',
      price: 28000,
    },
  ],
};

export function rateLine(rate: EventRate, guests: number) {
  const count = rate.basis === 'room' ? Math.ceil(guests / rate.guestsPerRoom) : rate.basis === 'guest' ? guests : 1;
  const price = Math.round((rate.price * (100 - rate.discount)) / 100);
  return { key: rate.key, name: rate.ru, basis: rate.basis, count, price, amount: count * price };
}

export function calculateEventBudget(format: string, guests: number, extras: readonly string[], pricing = defaultPricing) {
  const selected = pricing.formats.find((item) => item.enabled && item.key === format);
  if (!selected || !Number.isInteger(guests) || guests < 1 || guests > pricing.guestLimit) return null;
  const main = rateLine(selected, guests);
  const items = pricing.services
    .filter((item) => item.enabled && extras.includes(item.key))
    .map((item) => rateLine(item, guests));
  const service = (key: string) => items.find((item) => item.key === key);
  // Preserve fields consumed by existing booking integrations alongside custom services.
  return {
    main,
    items,
    base: main.amount,
    perGuest: main.basis === 'guest' ? main.price : null,
    rooms: items.find((item) => item.basis === 'room')?.count ?? 0,
    hotel: service('hotel')?.amount ?? 0,
    corkage: service('corkage')?.amount ?? 0,
    baths: service('baths')?.amount ?? 0,
    total: items.reduce((sum, item) => sum + item.amount, main.amount),
  };
}
export type EventBudget = NonNullable<ReturnType<typeof calculateEventBudget>>;
