'use client';

import { enquiryExtras } from '@/lib/event-quote';
import type { Locale } from '@/lib/locales';
import { enquiryCopy } from './enquiry-copy';
import { startingPrice } from './event-budget-copy';
import { useEventPlan } from './event-calculator';
import styles from './enquiry.module.css';

export function EventQuoteFields() {
  const { venue, guests, extras, format, seating, quote, copy } = useEventPlan();

  return (
    <div className={styles.eventDetails}>
      <input type="hidden" name="event" value={format} />
      <input type="hidden" name="guests" value={guests} />
      <input type="hidden" name="venue" value={venue ?? ''} />
      <input type="hidden" name="seating" value={seating ?? ''} />
      {extras.map((item) => (
        <input type="hidden" key={item} name="extras" value={item} />
      ))}
      <div className={styles.fields}>
        <h3 className={styles.groupTitle}>
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="3" />
            <path d="M7 3v4m10-4v4M3 10h18M8 15h2m4 0h2" />
          </svg>
          {quote.details}
        </h3>
        <label className={styles.fullWidthField}>
          {quote.date}
          <input name="date" type="date" />
        </label>
      </div>
      <details className={styles.wishes}>
        <summary>{copy.more}</summary>
        <fieldset className={styles.quoteExtras}>
          {enquiryExtras.map((item) => (
            <label key={item} className={styles.consent}>
              <input type="checkbox" name="extras" value={item} />
              <span>{quote.services[item]}</span>
            </label>
          ))}
        </fieldset>
      </details>
    </div>
  );
}

export function EventSummary({ locale }: { locale: Locale }) {
  const { venue, blockedVenue, seating, guests, extras, format, estimate, pricing, showVenues, quote, copy, names } = useEventPlan();

  return (
    <aside className={styles.quoteSummary} aria-labelledby="event-summary-title">
      <h3 id="event-summary-title">{quote.summary}</h3>
      <dl>
        <div>
          <dt>{enquiryCopy[locale].event}</dt>
          <dd>{names[format]}</dd>
        </div>
        <div>
          <dt>{quote.guests}</dt>
          <dd>{estimate ? guests : '—'}</dd>
        </div>
        {seating && (
          <div>
            <dt>{quote.seating}</dt>
            <dd>{quote.layouts[seating]}</dd>
          </div>
        )}
        {estimate?.perGuest != null && (
          <div>
            <dt>{copy.guestRate}</dt>
            <dd>{startingPrice(locale, estimate.perGuest)}</dd>
          </div>
        )}
        {showVenues && (
          <div>
            <dt>{quote.venue}</dt>
            <dd>
              <a href="#event-venues" aria-label={venue ? `${copy.chooseVenue} · ${quote.venues[venue]}` : undefined}>
                {venue ? quote.venues[venue] : copy.chooseVenue}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 19 19 5M6 5h13v13" />
                </svg>
              </a>
            </dd>
          </div>
        )}
      </dl>
      {blockedVenue && <p role="alert">{quote.overCapacity}</p>}
      {extras.length > 0 && (
        <ul role="list">
          {extras.map((item) => (
            <li key={item}>{names[item]}</li>
          ))}
        </ul>
      )}
      <div className={styles.estimate}>
        {estimate ? (
          <>
            {copy.summary}
            <strong>{startingPrice(locale, estimate.total)}</strong>
            <p>{copy.disclaimer}</p>
          </>
        ) : (
          <p>{copy.guestRange(pricing.guestLimit)}</p>
        )}
      </div>
      <a className={styles.edit} href="#event-calculator">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 16 16.5 3.5a2.8 2.8 0 0 1 4 4L8 20l-5 1 1-5Zm10-10 4 4" />
        </svg>
        {copy.edit}
      </a>
    </aside>
  );
}
