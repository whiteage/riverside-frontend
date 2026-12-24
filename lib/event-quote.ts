import { dateStamp } from '@/lib/integrations/booking';
import type { EventPricing } from '@/lib/event-budget';

export const quoteVenues = ['hall', 'pavilion', 'terrace'] as const;
export const quoteSeating = ['theatre', 'classroom', 'round', 'buffet'] as const;
export type SeatingLimits = Partial<Record<(typeof quoteVenues)[number], Partial<Record<(typeof quoteSeating)[number], number | null>>>>;
export const enquiryExtras = ['ceremony', 'private-beach', 'bridal-preparation', 'pier', 'planning', 'parking'] as const;

export type EventQuote = {
  venue: (typeof quoteVenues)[number] | null;
  guests: number;
  seating: (typeof quoteSeating)[number] | null;
  extras: string[];
  date: string | null;
};

function isOption<T extends string>(options: readonly T[], value: unknown): value is T {
  return typeof value === 'string' && options.some((option) => option === value);
}

export function parseEventQuote(value: unknown, pricing: EventPricing): EventQuote | null {
  if (!value || typeof value !== 'object') return null;
  const { venue, guests, seating, extras, date } = value as Record<string, unknown>;
  if (venue !== null && !isOption(quoteVenues, venue)) return null;
  if (seating !== null && !isOption(quoteSeating, seating)) return null;
  if (typeof guests !== 'number' || !Number.isInteger(guests) || guests < 1 || guests > pricing.guestLimit) return null;
  const quoteExtras = [...enquiryExtras, ...pricing.services.filter(s => s.enabled).map(s => s.key)];
  if (!Array.isArray(extras) || extras.length > quoteExtras.length || !extras.every((extra) => isOption(quoteExtras, extra))) return null;
  if (date !== null && (typeof date !== 'string' || dateStamp(date) === null)) return null;
  return { venue, guests, seating, extras: Array.from(new Set(extras)), date };
}

export function venueCapacity(venue: EventQuote['venue'], event: string, prices: EventPricing, seating: EventQuote['seating'] = null) {
  if (!venue) return null;
  const general = venue === 'hall'
    ? prices.formats.find(item => item.key === event)?.hallCapacity
    : venue === 'pavilion' ? prices.pavilionCapacity : prices.terraceCapacity;
  // An empty layout limit is unconfirmed. An explicit zero excludes this layout.
  const layout = seating ? prices.seatingLimits?.[venue]?.[seating] : null;
  if (layout == null) return general || null;
  return general ? Math.min(general, layout) : layout;
}

export function exceedsCapacity(quote: Pick<EventQuote, 'venue' | 'guests' | 'seating'>, event: string, prices: EventPricing) {
  const limit = venueCapacity(quote.venue, event, prices, quote.seating);
  return limit === 0 || (limit !== null && quote.guests > limit);
}
