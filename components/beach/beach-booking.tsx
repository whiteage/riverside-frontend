'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { beachBookingLimits, beachChairs, beachPrices, isBeachBookingDate, type BeachAvailability, type BeachOrder } from '@/lib/beach-booking';
import type { Locale } from '@/lib/locales';
import contentStyles from '@/components/content/content.module.css';
import { beachBookingCopy } from './beach-booking-copy';
import { BeachMap } from './beach-map';
import styles from './beach-booking.module.css';

type Step = 'map' | 'checkout' | 'order';
type AvailabilityResult = { date: string; data?: BeachAvailability; failed?: boolean };

const apiPath = process.env.NEXT_PUBLIC_BEACH_PATH?.trim() || '';
const previewText = {
  ru: 'Демонстрация схемы. Бронирование недоступно.',
  en: 'Preview only. Booking is unavailable.',
  de: 'Nur Vorschau. Buchungen sind nicht möglich.',
  zh: '仅供预览，暂不可预订。',
};
const orderStorageKey = 'riverside.beachOrder';

async function bookingRequest<T>(query = '', options?: RequestInit): Promise<T> {
  if (!apiPath) throw new Error("Booking service unavailable");
  const response = await fetch(apiPath + query, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.code);
  return data;
}

function amountFor(ids: string[]) {
  return beachChairs.reduce((total, chair) => total + (ids.includes(chair.id) ? beachPrices[chair.category] : 0), 0);
}

export function BeachBooking({ locale }: { locale: Locale }) {
  const copy = beachBookingCopy[locale];
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
  const visitDate = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' });
  const [limits, setLimits] = useState<ReturnType<typeof beachBookingLimits>>();
  const [date, setDate] = useState('');
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>('map');
  const [result, setResult] = useState<AvailabilityResult | null>(null);
  const [refresh, setRefresh] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [order, setOrder] = useState<BeachOrder | null>(null);
  const [now, setNow] = useState(0);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const requestId = useRef<string | null>(null);
  const validDate = isBeachBookingDate(date);
  const availability = !apiPath ? { chairs: {} } : validDate && result?.date === date ? result.data : undefined;
  const failed = result?.date === date && result.failed;
  const total = amountFor(selected);
  const seconds = order ? Math.max(0, Math.ceil((order.expiresAt - now) / 1000)) : 0;
  const status = order?.status === 'held' && seconds === 0 ? 'expired' : order?.status;
  const countdown = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [open]);

  useEffect(() => {
    setLimits(beachBookingLimits());
    let id: string | null = null;
    try { id = sessionStorage.getItem(orderStorageKey); } catch { /* The current session can still book. */ }
    if (!apiPath || !id) return;
    const request = new AbortController();
    void bookingRequest<{ order: BeachOrder }>(`?id=${encodeURIComponent(id)}`, { signal: request.signal })
      .then(({ order: stored }) => {
        setOrder((current) => current ?? stored);
        setNow(Date.now());
      })
      .catch(() => { /* An earlier demo order may no longer be present. */ });
    return () => request.abort();
  }, []);

  useEffect(() => {
    if (!apiPath || !open || step !== 'map' || !validDate) return;
    const request = new AbortController();
    async function loadAvailability() {
      try {
        const data = await bookingRequest<BeachAvailability>(`?date=${date}`, { signal: request.signal });
        if (request.signal.aborted) return;
        setResult({ date, data });
        setSelected((current) => current.filter((id) => !data.chairs[id]));
      } catch {
        if (!request.signal.aborted) {
          setResult((current) => ({ date, data: current?.date === date ? current.data : undefined, failed: true }));
        }
      }
    }
    void loadAvailability();
    const timer = window.setInterval(() => { void loadAvailability(); }, 5000);
    return () => {
      request.abort();
      window.clearInterval(timer);
    };
  }, [date, open, refresh, step, validDate]);

  useEffect(() => {
    if (!open || step !== 'order' || order?.status !== 'held') return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [open, order?.status, step]);

  function changeDate(value: string) {
    setDate(value);
    setResult(null);
    setError('');
    requestId.current = null;
  }

  function showMap(value: string) {
    changeDate(isBeachBookingDate(value) ? value : '');
    setSelected([]);
    setRefresh((current) => current + 1);
    setStep('map');
    setOpen(true);
  }

  function toggleChair(id: string) {
    requestId.current = null;
    setError('');
    setSelected((current) => current.includes(id) ? current.filter((seat) => seat !== id) : [...current, id]);
  }

  async function saveOrder(method: 'POST' | 'PATCH', data: object) {
    setPending(true);
    setError('');
    try {
      const { order: saved } = await bookingRequest<{ order: BeachOrder }>('', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(12000),
      });
      setOrder(saved);
      setNow(Date.now());
      setStep('order');
      try { sessionStorage.setItem(orderStorageKey, saved.id); } catch { /* The status stays visible in this session. */ }
    } catch (failure) {
      const code = failure instanceof Error ? failure.message : '';
      if (code === 'unavailable') {
        setStep('map');
        requestId.current = null;
      }
      setError(code === 'unavailable' ? copy.unavailable : code === 'invalid' ? copy.invalid : copy.error);
    } finally {
      setPending(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !validDate || selected.length === 0) return;
    requestId.current ??= crypto.randomUUID();
    void saveOrder('POST', {
      id: requestId.current,
      date,
      chairIds: selected,
    });
  }

  function updateOrder(action: 'pay' | 'cancel') {
    if (order && !pending) void saveOrder('PATCH', { id: order.id, action });
  }

  const title = { map: copy.planTitle, checkout: copy.checkoutTitle, order: copy.orderTitle }[step];

  return (
    <>
      <button type="button" className={`button ${contentStyles.beachBooking}`} onClick={(event) => {
        trigger.current = event.currentTarget;
        showMap(date);
      }}>{copy.openMap}</button>
      {order && (
        <button type="button" className={`button button--outline ${styles.myOrder}`} onClick={(event) => {
          trigger.current = event.currentTarget;
          setError('');
          setNow(Date.now());
          setStep('order');
          setOpen(true);
        }}>{copy.myOrder}</button>
      )}
      <dialog
        ref={dialog} className={styles.dialog} data-step={step} aria-labelledby="beach-booking-title"
        onCancel={(event) => { if (pending) event.preventDefault(); }}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus();
        }}
      >
        {open && (
          <div className={styles.dialogContent}>
            <header className={styles.header}>
              <div>
                <h2 id="beach-booking-title">{title}</h2>
                <p>{copy.demo}</p>
              </div>
              <button type="button" autoFocus className={styles.close} aria-label={copy.close} disabled={pending} onClick={() => dialog.current?.close()}>×</button>
            </header>
            {step === 'map' && (
              <>
                <div className={styles.dateBar}>
                  {limits && (
                    <label>{copy.date}<input type="date" min={limits.min} max={limits.max} value={date} onChange={(event) => changeDate(event.currentTarget.value)} /></label>
                  )}
                  <p>{copy.standard} {money.format(beachPrices.standard)} <span aria-hidden="true">·</span> {copy.vip} {money.format(beachPrices.vip)}</p>
                </div>
                <BeachMap copy={copy} availability={availability} selected={selected} onSelect={toggleChair} />
                {failed && (
                  <p role="alert" className={styles.feedback}>{copy.error} <button type="button" onClick={() => setRefresh((current) => current + 1)}>{copy.retry}</button></p>
                )}
                {!apiPath && <p className={styles.feedback}>{previewText[locale]}</p>}
                {apiPath && !validDate && <p className={styles.feedback}>{limits ? copy.chooseDates : copy.outOfSeason}</p>}
                {validDate && !availability && !failed && <p role="status" className={styles.feedback}>{copy.loading}</p>}
                {error && <p role="alert" className={styles.feedback}>{error}</p>}
                <footer className={styles.actions}>
                  <p aria-live="polite">{copy.selected} <strong>{selected.length}</strong><br />{copy.total} <strong>{money.format(total)}</strong></p>
                  <button type="button" className="button" disabled={!apiPath || !selected.length || !availability} onClick={() => setStep('checkout')}>{copy.checkout}</button>
                </footer>
              </>
            )}
            {step === 'checkout' && (
              <form className={styles.form} onSubmit={submit}>
                <div className={styles.summary}>
                  <p>{visitDate.format(new Date(date))} · {copy.seat} {selected.join(', ')}</p>
                  <p>{copy.total} <strong>{money.format(total)}</strong></p>
                </div>
                {error && <p role="alert" className={styles.feedback}>{error}</p>}
                <footer className={styles.actions}>
                  <button type="button" className="button button--outline" disabled={pending} onClick={() => { setError(''); setStep('map'); }}>{copy.back}</button>
                  <button type="submit" className="button" disabled={pending}>{copy.reserve}</button>
                </footer>
              </form>
            )}
            {step === 'order' && order && status && (
              <section className={styles.order} aria-label={copy.orderTitle}>
                <div className={styles.summary}>
                  <p role="status" className={styles.orderStatus}>{copy.orderStates[status]}</p>
                  <p>{visitDate.format(new Date(order.date))} · {copy.seat} {order.chairIds.join(', ')}</p>
                  <p>{copy.total} <strong>{money.format(order.total)}</strong></p>
                  {status === 'held' && <p>{copy.remaining} <strong className={styles.countdown}>{countdown}</strong></p>}
                </div>
                {error && <p role="alert" className={styles.feedback}>{error}</p>}
                <footer className={styles.actions}>
                  {status === 'held' ? (
                    <>
                      <button type="button" className="button button--outline" disabled={pending} onClick={() => updateOrder('cancel')}>{copy.cancel}</button>
                      <button type="button" className="button" disabled={pending} onClick={() => updateOrder('pay')}>{copy.pay}</button>
                    </>
                  ) : <button type="button" className="button" onClick={() => showMap(order.date)}>{copy.back}</button>}
                </footer>
              </section>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
