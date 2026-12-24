import type { Locale } from '@/lib/locales';

type BudgetCopy = {
  title: string;
  disclaimer: string;
  from: (price: string) => string;
  format: string;
  guestRate: string;
  perGuest: string;
  perRoom: string;
  guests: (count: number) => string;
  rooms: (count: number) => string;
  roomsHint: (count: number) => string;
  group: string;
  extras: string;
  summary: string;
  total: string;
  chooseVenue: string;
  select: string;
  selected: string;
  capacity: (count: number) => string;
  checkCapacity: string;
  more: string;
  edit: string;
  request: string;
  adjustGuests: string;
  layoutUnavailable: string;
  layoutPending: string;
  guestRange: (limit: number) => string;
};

function russianCount(n: number, one: string, few: string, many: string) {
  const form = new Intl.PluralRules('ru').select(n);
  return `${n} ${form === 'one' ? one : form === 'few' ? few : many}`;
}

export function rubles(locale: Locale, price: number) {
  return new Intl.NumberFormat(locale, {
    style: 'currency', currency: 'RUB', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0,
  }).format(price);
}

export function startingPrice(locale: Locale, price: number) {
  return budgetCopy[locale].from(rubles(locale, price));
}

export const budgetCopy: Record<Locale, BudgetCopy> = {
  ru: {
    title: 'Калькулятор бюджета мероприятия',
    disclaimer: 'Расчёт предварительный и не является публичной офертой.',
    from: (price) => `от ${price}`,
    format: 'Формат мероприятия', guestRate: 'Цена за гостя',
    perGuest: 'за гостя', perRoom: 'за номер',
    guests: (n) => russianCount(n, 'гость', 'гостя', 'гостей'),
    rooms: (n) => russianCount(n, 'номер', 'номера', 'номеров'),
    roomsHint: (n) => `До ${n} гостей в номере`,
    group: 'За всю компанию', extras: 'Дополнительные услуги',
    summary: 'Предварительная смета', total: 'Итого',
    chooseVenue: 'Выбрать площадку', select: 'Выбрать', selected: 'Выбрано',
    capacity: (n) => `До ${n} гостей`, checkCapacity: 'Вместимость уточнит менеджер',
    more: 'Другие пожелания вне сметы', edit: 'Изменить расчёт', request: 'Забронировать дату',
    adjustGuests: 'Изменить число гостей', layoutUnavailable: 'Рассадка недоступна', layoutPending: 'Рассадку уточнит менеджер',
    guestRange: (n) => `Введите целое число от 1 до ${n}`,
  },
  en: {
    title: 'Event budget calculator',
    disclaimer: 'This estimate is indicative and does not constitute a public offer.',
    from: (price) => `from ${price}`,
    format: 'Event type', guestRate: 'Price per guest',
    perGuest: 'per guest', perRoom: 'per room',
    guests: (n) => `${n} ${n === 1 ? 'guest' : 'guests'}`,
    rooms: (n) => `${n} ${n === 1 ? 'room' : 'rooms'}`,
    roomsHint: (n) => `Up to ${n} guests per room`,
    group: 'For the whole group', extras: 'Optional extras',
    summary: 'Estimated cost', total: 'Total',
    chooseVenue: 'Choose a venue', select: 'Select', selected: 'Selected',
    capacity: (n) => `Up to ${n} guests`, checkCapacity: 'Ask about capacity',
    more: 'Other requests outside the estimate', edit: 'Edit estimate', request: 'Reserve a date',
    adjustGuests: 'Change guest count', layoutUnavailable: 'Layout unavailable', layoutPending: 'Layout subject to confirmation',
    guestRange: (n) => `Enter a whole number from 1 to ${n}`,
  },
  de: {
    title: 'Budgetrechner für Ihre Veranstaltung',
    disclaimer: 'Die Berechnung ist vorläufig und stellt kein verbindliches Angebot dar.',
    from: (price) => `ab ${price}`,
    format: 'Veranstaltungsart', guestRate: 'Preis pro Gast',
    perGuest: 'pro Gast', perRoom: 'pro Zimmer',
    guests: (n) => `${n} ${n === 1 ? 'Gast' : 'Gäste'}`,
    rooms: (n) => `${n} Zimmer`,
    roomsHint: (n) => `Bis zu ${n} Gäste pro Zimmer`,
    group: 'Für die gesamte Gruppe', extras: 'Zusatzleistungen',
    summary: 'Kostenschätzung', total: 'Gesamt',
    chooseVenue: 'Veranstaltungsort wählen', select: 'Auswählen', selected: 'Ausgewählt',
    capacity: (n) => `Bis zu ${n} Gäste`, checkCapacity: 'Kapazität auf Anfrage',
    more: 'Weitere Wünsche außerhalb der Kalkulation', edit: 'Berechnung ändern', request: 'Termin reservieren',
    adjustGuests: 'Gästezahl ändern', layoutUnavailable: 'Bestuhlung nicht verfügbar', layoutPending: 'Bestuhlung auf Anfrage',
    guestRange: (n) => `Geben Sie eine ganze Zahl zwischen 1 und ${n} ein`,
  },
  zh: {
    title: '活动预算计算器',
    disclaimer: '本预算仅供参考，不构成公开要约。',
    from: (price) => `${price} 起`,
    format: '活动类型', guestRate: '每位价格',
    perGuest: '每位', perRoom: '每间',
    guests: (n) => `${n} 位宾客`,
    rooms: (n) => `${n} 间客房`,
    roomsHint: (n) => `每间最多入住 ${n} 人`,
    group: '全体宾客合计', extras: '附加服务',
    summary: '费用预估', total: '合计',
    chooseVenue: '选择场地', select: '选择', selected: '已选择',
    capacity: (n) => `最多容纳 ${n} 人`, checkCapacity: '请向经理确认场地容量',
    more: '预估费用以外的其他需求', edit: '修改预算', request: '预订日期',
    adjustGuests: '修改宾客人数', layoutUnavailable: '不支持此布局', layoutPending: '座位布局需经理确认',
    guestRange: (n) => `请输入 1 至 ${n} 之间的整数`,
  },
};
