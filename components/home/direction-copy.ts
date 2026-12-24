import type { homeContent } from '@/content/hotel';
import type { Directions } from '@/content/directions';
import { lowestRoom } from '@/content/room-data';
import { roomPriceFrom, roomRate, type Room } from '@/components/hotel/hotel-copy';
import { beachPrices } from '@/lib/beach-booking';
import type { EventPricing } from '@/lib/event-budget';
import { homeCopy } from '@/lib/home-copy';
import type { Locale } from '@/lib/locales';
import { text } from './home-sections-copy';

function categoryCount(n: number, locale: Locale) {
  const forms: Record<string, string> = { one: 'категория', few: 'категории', many: 'категорий' };
  return {
    ru: n + ' ' + forms[new Intl.PluralRules('ru').select(n)] + ' номеров',
    en: n + (n === 1 ? ' room category' : ' room categories'),
    de: n + (n === 1 ? ' Zimmerkategorie' : ' Zimmerkategorien'),
    zh: n + ' 种房型',
  }[locale];
}

export function directionCopy(
  locale: Locale, overview: ReturnType<typeof homeContent>['overview'], activities: ReturnType<typeof homeContent>['activities'],
  settings: Directions, rooms: Room[], rates: EventPricing,
) {
  const min = lowestRoom(rooms);
  const hotel = min && settings.hotelPrice ? { ...min, priceFrom: settings.hotelPrice } : min;
  const money = new Intl.NumberFormat(locale, {
    style: 'currency', currency: 'RUB', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0,
  });
  const guestPrice = (value?: number | null) => {
    if (!value || !Number.isFinite(value)) return '';
    const p = money.format(value);
    return { ru: 'От ' + p + ' за гостя', en: 'From ' + p + ' per guest', de: 'Ab ' + p + ' pro Gast', zh: '每位 ' + p + ' 起' }[locale];
  };
  const perGuest = rates.formats.filter((row) => row.enabled && row.basis === 'guest').map((row) => row.price);
  const prices = {
    beach: text[locale].beachPrice(money.format(settings.beachPrice || beachPrices.standard)),
    hotel: hotel ? roomRate(locale, hotel) : '',
    bath: roomPriceFrom(locale, { priceFrom: settings.bathPrice || 600 }),
    events: guestPrice(settings.eventsPrice || Math.min(...perGuest)),
  };

  // Only update untouched template facts. Text intentionally edited in Pages wins.
  const source = homeCopy[locale].introFacts(roomPriceFrom(locale));
  const count = categoryCount(rooms.length, locale);
  const facts = overview.facts.flatMap((fact) => {
    if (fact.id === 'facts-1' && fact.title === source[1][0]) {
      return hotel ? [{ ...fact, title: roomPriceFrom(locale, hotel) }] : [];
    }
    if (fact.id === 'facts-0' && rooms.length !== 8 && fact.note === source[0][1]) {
      return [{ ...fact, note: count }];
    }
    return [fact];
  });
  const cards = activities.cards.map((card, index) => {
    if (index !== 0 || rooms.length === 8 || card.description !== text[locale].hotel[1]) return card;
    return { ...card, description: count };
  });
  return { prices, overview: { ...overview, facts }, activities: { ...activities, cards } };
}
