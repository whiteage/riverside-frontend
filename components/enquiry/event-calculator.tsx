'use client';

import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { calculateEventBudget, rateLine, type EventBudget, type EventPricing, type EventRate } from '@/lib/event-budget';
import type { eventsContent } from '@/content/secondary';
import { SeatingDiagram } from '@/components/content/seating';
import { exceedsCapacity, quoteSeating, quoteVenues, venueCapacity, type EventQuote } from '@/lib/event-quote';
import type { Locale } from '@/lib/locales';
import { budgetCopy, rubles, startingPrice } from './event-budget-copy';
import { eventQuoteCopy } from './event-quote-copy';
import styles from './event-calculator.module.css';

type Venue = (typeof quoteVenues)[number];
type Content = ReturnType<typeof eventsContent>;
type Settings = {
  locale: Locale;
  pricing: EventPricing;
  showRequest: boolean;
  labels: Content['calculator'];
  request: Content['request'];
  venueCopy: Content['venues'];
  showVenues: boolean;
};
type Plan = {
  pricing: EventPricing;
  showVenues: boolean;
  copy: (typeof budgetCopy)[Locale];
  quote: (typeof eventQuoteCopy)[Locale];
  names: Record<string, string>;
  format: string;
  guests: number;
  extras: string[];
  estimate: EventBudget | null;
  venue: EventQuote['venue'];
  blockedVenue: EventQuote['venue'];
  seating: EventQuote['seating'];
  setSeating: (value: EventQuote['seating']) => void;
  showRequest: boolean;
  choose: (venue: Venue) => void;
  setFormat: (format: string) => void;
  guestInput: string;
  setGuestInput: (value: string) => void;
  toggle: (item: string) => void;
};

const PlanContext = createContext<Plan | null>(null);

export function useOptionalPlan() {
  return useContext(PlanContext);
}

export function useEventPlan() {
  const plan = useOptionalPlan();
  if (!plan) throw new Error('Event options require an EventCalculator.');
  return plan;
}

export function VenueCapacity({ locale, id }: { locale: Locale; id: Venue }) {
  const { format, pricing, seating, copy, quote } = useEventPlan();
  const limit = venueCapacity(id, format, pricing, seating);
  if (limit === 0) return copy.layoutUnavailable;
  const capacity = limit === null ? copy.checkCapacity : budgetCopy[locale].capacity(limit);
  if (!seating) return capacity;
  const pending = pricing.seatingLimits?.[id]?.[seating] == null;
  if (pending) return limit ? capacity + ' · ' + copy.layoutPending : capacity;
  return quote.layouts[seating] + ' · ' + capacity;
}

export function VenueChoice({ id }: { id: Venue }) {
  const { venue, choose, guests, format, pricing, copy, quote, seating } = useEventPlan();
  const limit = venueCapacity(id, format, pricing, seating);
  const unavailable = exceedsCapacity({ venue: id, guests, seating }, format, pricing);
  const selected = venue === id;
  return (
    <div className={styles.venueAction}>
      <label className={styles.venueChoice}>
        <input
          type="radio"
          name="venueChoice"
          value={id}
          disabled={unavailable}
          checked={selected}
          onChange={() => choose(id)}
          aria-label={quote.venues[id]}
        />
        {selected ? copy.selected : copy.select}
      </label>
      {unavailable && (
        <a className={styles.adjust} href={limit === 0 ? '#event-seating' : '#event-guests'}>
          {limit === 0 ? copy.edit : copy.adjustGuests}
        </a>
      )}
    </div>
  );
}

function Step({ number, children }: { number: string; children: ReactNode }) {
  return (
    <span className={styles.step}>
      <span aria-hidden="true">{number}</span>
      {children}
    </span>
  );
}

export function EventPlanProvider({
  children,
  locale,
  pricing,
  labels,
  request,
  venueCopy,
  showVenues,
  showRequest,
}: Settings & { children: ReactNode }) {
  const copy = {
    ...budgetCopy[locale],
    ...labels,
    chooseVenue: venueCopy.title,
    request: venueCopy.button,
    select: venueCopy.select,
    selected: venueCopy.selected,
    checkCapacity: venueCopy.checkCapacity,
  };
  const quote = { ...eventQuoteCopy[locale], ...request, guests: labels.guestLabel, venues: venueCopy.venueNames };
  const names: Record<string, string> = { ...quote.services };
  for (const option of [...pricing.formats, ...pricing.services]) names[option.key] = option[locale] || option.ru;
  const [format, setFormat] = useState(pricing.formats[0].key);
  const [guestInput, setGuestInput] = useState(String(pricing.initialGuests));
  const [extras, setExtras] = useState<string[]>([]);
  const [choice, setChoice] = useState<EventQuote['venue']>();
  const [seating, setSeating] = useState<EventQuote['seating']>(null);
  const guests = Number(guestInput);
  // Remember the choice while editing, but never submit or share an over-capacity venue.
  const requested = showVenues ? choice ?? null : null;
  const blockedVenue = exceedsCapacity({ venue: requested, guests, seating }, format, pricing) ? requested : null;
  const venue = blockedVenue ? null : requested;
  const estimate = calculateEventBudget(format, guests, extras, pricing);
  useEffect(() => {
    function syncVenue() {
      if (!showVenues) return;
      const selected = new URLSearchParams(window.location.search).get('venue');
      setChoice(quoteVenues.find((item) => item === selected) ?? null);
    }
    syncVenue();
    window.addEventListener('popstate', syncVenue);
    return () => window.removeEventListener('popstate', syncVenue);
  }, [showVenues]);

  useEffect(() => {
    if (choice === undefined || !showVenues) return;
    const url = new URL(window.location.href);
    if (venue) url.searchParams.set('venue', venue);
    else url.searchParams.delete('venue');
    if (url.href !== window.location.href) window.history.replaceState(null, '', url);
  }, [choice, venue, showVenues]);

  function toggle(item: string) {
    setExtras((current) => (current.includes(item) ? current.filter((key) => key !== item) : [...current, item]));
  }

  return (
    <PlanContext.Provider
      value={{
        pricing,
        showVenues,
        copy,
        quote,
        names,
        format,
        guests,
        extras,
        venue,
        choose: setChoice,
        blockedVenue,
        seating,
        setSeating,
        showRequest,
        estimate,
        setFormat,
        guestInput,
        setGuestInput,
        toggle,
      }}
    >
      {children}
    </PlanContext.Provider>
  );
}

export function EventCalculator({ locale }: { locale: Locale }) {
  const {
    format,
    guests,
    extras,
    venue,
    blockedVenue,
    seating,
    setSeating,
    showRequest,
    estimate,
    setFormat,
    guestInput,
    setGuestInput,
    toggle,
    copy,
    quote,
    names,
    pricing,
    showVenues,
  } = useEventPlan();
  const price = (amount: number) => startingPrice(locale, amount);
  const total = estimate ? price(estimate.total) : '—';
  const unit = (item: EventRate) =>
    item.basis === 'room' ? copy.perRoom : item.basis === 'group' ? copy.group : copy.perGuest;
  const allPerGuest = pricing.formats.every((item) => item.basis === 'guest');
  const { guestLimit, services } = pricing;
  const sliderMax = Math.min(guestLimit, guests > 90 ? guestLimit : 90);
  const sliderGuests = estimate ? guests : 1;

  function calculation(line: EventBudget['main']) {
    if (line.basis === 'group') return null;
    const quantity = line.basis === 'room' ? copy.rooms(line.count) : copy.guests(line.count);
    return (
      <small>
        {quantity} × {rubles(locale, line.price)}
      </small>
    );
  }

  return (
    <section id="event-calculator" tabIndex={-1} className={styles.calculator} aria-labelledby="event-calculator-title">
      <div className="container">
        <h2 className={styles.head} id="event-calculator-title">
          {copy.title}
        </h2>
        <div className={styles.columns}>
          <div className={styles.controls}>
            <fieldset>
              <legend className={styles.formatLegend}>
                <span>
                  <Step number="01">{copy.format}</Step>
                  {allPerGuest && <small>{copy.guestRate}</small>}
                </span>
              </legend>
              <div className={styles.formats}>
                {pricing.formats.map((item) => (
                  <label className={styles.format} key={item.key}>
                    <input
                      type="radio"
                      name="eventFormat"
                      value={item.key}
                      checked={format === item.key}
                      onChange={() => setFormat(item.key)}
                    />
                    <strong>{names[item.key]}</strong>
                    <span>
                      {price(rateLine(item, 1).price)}
                      {!allPerGuest && ' ' + unit(item)}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <div className={styles.guestRow}>
                <label htmlFor="event-guests">
                  <Step number="02">{quote.guests}</Step>
                </label>
                <input
                  id="event-guests"
                  className={styles.number}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={guestLimit}
                  step={1}
                  value={guestInput}
                  required
                  onChange={(event) => setGuestInput(event.target.value)}
                  aria-invalid={!estimate}
                  aria-describedby={estimate ? undefined : 'event-guests-error'}
                />
              </div>
              <input
                className={styles.slider}
                type="range"
                min={1}
                max={sliderMax}
                step={1}
                style={{ '--progress': `${(100 * (sliderGuests - 1)) / (sliderMax - 1)}%` } as CSSProperties}
                aria-label={quote.guests}
                aria-valuetext={copy.guests(sliderGuests)}
                value={sliderGuests}
                onChange={(event) => setGuestInput(event.target.value)}
              />
              <div className={styles.scale} aria-hidden="true">
                <span>1</span>
                <span>{sliderMax}</span>
              </div>
              {!estimate && (
                <small id="event-guests-error" role="alert">
                  {copy.guestRange(guestLimit)}
                </small>
              )}
            </div>

            <fieldset id="event-seating">
              <legend><Step number="03">{quote.seating}</Step></legend>
              <div className={styles.layouts}>
                {quoteSeating.map((layout) => {
                  const current = venue ?? blockedVenue;
                  const limit = current && pricing.seatingLimits?.[current]?.[layout] != null
                    ? venueCapacity(current, format, pricing, layout) : null;
                  return (
                    <button
                      key={layout}
                      type="button"
                      aria-pressed={seating === layout}
                      onClick={() => setSeating(seating === layout ? null : layout)}
                    >
                      <span className={styles.diagram}><SeatingDiagram layout={layout} /></span>
                      {quote.layouts[layout]}
                      {limit !== null && <small>{limit === 0 ? copy.layoutUnavailable : copy.capacity(limit)}</small>}
                    </button>
                  );
                })}
              </div>
              {blockedVenue && (
                <p className={styles.conflict} role="alert">
                  {quote.venues[blockedVenue]} · <VenueCapacity locale={locale} id={blockedVenue} />.{' '}
                  <a href="#event-venues">{copy.chooseVenue}</a>
                </p>
              )}
            </fieldset>

            {services.length > 0 && (
              <fieldset>
                <legend>
                  <Step number="04">{copy.extras}</Step>
                </legend>
                <div className={styles.services}>
                  {services.map((item) => {
                    const line = rateLine(item, sliderGuests);
                    return (
                      <label className={styles.service} key={item.key}>
                        <input
                          type="checkbox"
                          name="budgetExtra"
                          value={item.key}
                          checked={extras.includes(item.key)}
                          onChange={() => toggle(item.key)}
                        />
                        <span>
                          <strong>
                            {names[item.key]}
                            {item.discount > 0 && <b> −{item.discount}%</b>}
                          </strong>
                          <small>
                            {item.basis === 'room' && estimate && <>{copy.rooms(line.count)} · </>}
                            {item.basis !== 'group' && price(line.price)}{' '}
                            {item.discount > 0 && <del>{rubles(locale, item.price)}</del>}{' '}
                            {item.basis === 'room' ? copy.roomsHint(item.guestsPerRoom) : unit(item)}
                          </small>
                        </span>
                        <span className={styles.serviceAmount}>{estimate ? price(line.amount) : '—'}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}
            <a className={styles.mobileTotal} href="#event-estimate">
              {copy.total}
              <strong>{total} ↓</strong>
            </a>
          </div>

          <div className={styles.estimate} id="event-estimate">
            <h3>{copy.summary}</h3>
            <dl className={styles.lines}>
              <div>
                <dt>
                  {names[format]}
                  {estimate && calculation(estimate.main)}
                </dt>
                <dd>{estimate ? price(estimate.base) : '—'}</dd>
              </div>
              {services.map((item) => {
                const line = estimate?.items.find((s) => s.key === item.key);
                return (
                  <div key={item.key} className={line ? undefined : styles.inactive}>
                    <dt>
                      {(locale === 'ru' && item.short) || names[item.key]}
                      {line?.basis === 'room' && calculation(line)}
                    </dt>
                    <dd>{line ? price(line.amount) : '—'}</dd>
                  </div>
                );
              })}
            </dl>
            <div className={styles.total} role="status" aria-atomic="true">
              <span>{copy.total}</span>
              <strong>{total}</strong>
            </div>
            <p className={styles.disclaimer}>{copy.disclaimer}</p>
            {venue && (
              <p className={styles.chosen}>
                {quote.venues[venue]} · <VenueCapacity locale={locale} id={venue} />
              </p>
            )}
            {showVenues && !venue && (
              <a className={styles.pickVenue} href="#event-venues">{copy.chooseVenue}</a>
            )}
            {showRequest && !blockedVenue && estimate && (
              <a className={`button button--light ${styles.next}`} href="#request">
                {copy.request}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 4v16m-7-7 7 7 7-7" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
