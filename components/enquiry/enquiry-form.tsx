'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useOptionalPlan } from './event-calculator'
import { callbackTimes, contactMessageLimit, enquiryPath, eventTypes, parseContactMessage, parseEventRequest, type EnquiryKind } from '@/lib/integrations/enquiry'
import type { Locale } from '@/lib/locales'
import { site } from '@/lib/site'
import { contactCopy } from './contact-copy'
import { enquiryCopy } from './enquiry-copy'
import { startingPrice } from './event-budget-copy'
import { EventQuoteFields, EventSummary } from './event-quote-fields'
import styles from './enquiry.module.css'

const documents = '/riverside/wp-content/uploads/'

export function EnquiryForm({ enabled, locale = 'ru', kind = 'event', quote = false, complexEmail, eventPhoneHref }: {
  enabled: boolean; locale?: Locale; kind?: EnquiryKind; quote?: boolean; complexEmail: string; eventPhoneHref: string
}) {
  const [pending, setPending] = useState(false)
  const [interactive, setInteractive] = useState(false)
  useEffect(() => setInteractive(true), [])
  const [message, setMessage] = useState('')
  const [quoteRevision, setQuoteRevision] = useState(0)
  const submission = useRef<{ body: string; key: string } | null>(null)
  const isSending = useRef(false)
  const copy = enquiryCopy[locale]
  const contact = kind === 'contact' ? contactCopy[locale] : undefined
  const plan = useOptionalPlan()
  const quoteCopy = quote ? plan?.quote : undefined
  const available = enabled || Boolean(contact || quoteCopy)
  const eventLabel = (type: string) => copy.eventOptions?.[type] ?? type
  const eventOptions = eventTypes.map((type) => <option key={type} value={type}>{eventLabel(type)}</option>)

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!available || isSending.current) return

    if (quoteCopy && plan?.blockedVenue) {
      setMessage(quoteCopy.overCapacity)
      return
    }
    const form = event.currentTarget
    const fields = new FormData(form)
    const sender = {
      name: fields.get('name'),
      consent: fields.has('consent'),
      policy: fields.has('policy'),
      website: fields.get('website'),
    }
    const preferences = quoteCopy ? {
      venue: fields.get('venue') || null,
      guests: Number(fields.get('guests')),
      seating: fields.get('seating') || null,
      extras: fields.getAll('extras'),
      date: fields.get('date') || null,
    } : undefined
    const payload = contact
      ? { kind, ...sender, email: fields.get('email'), topic: fields.get('topic'), message: fields.get('message') }
      : { ...sender, phone: fields.get('phone'), event: fields.get('event'), time: fields.get('time'), quote: preferences, expectedTotal: quote ? plan?.estimate?.total : undefined }

    if (quoteCopy && plan) {
      const request = parseEventRequest(payload, plan.pricing)
      const quoteDetails = request?.quote
      if (!request || !quoteDetails) {
        setMessage(quoteCopy.invalid)
        return
      }

      if (!enabled) {
        const type = plan.names[plan.format]
        const details = [
          `${copy.name}: ${request.name}`,
          `${copy.phone}: ${request.phone}`,
          `${copy.callback}: ${copy.callbackOptions?.[request.time] ?? request.time}`,
          `${copy.event}: ${type}`,
          `${quoteCopy.guests}: ${quoteDetails.guests}`,
          quoteDetails.venue && `${quoteCopy.venue}: ${quoteCopy.venues[quoteDetails.venue]}`,
          quoteDetails.seating && `${quoteCopy.seating}: ${quoteCopy.layouts[quoteDetails.seating]}`,
          quoteDetails.date && `${quoteCopy.date}: ${quoteDetails.date}`,
          plan.extras.length && `${quoteCopy.extras}: ${plan.extras.map((item) => plan.names[item]).join(', ')}`,
          quoteDetails.extras.some(item => !plan.extras.includes(item)) &&
            `${plan.copy.more}: ${quoteDetails.extras.filter(item => !plan.extras.includes(item)).map(item => plan.names[item]).join(', ')}`,
          ...(request.estimate?.items || []).filter(item => item.basis === 'room')
            .map(item => plan.names[item.key] + ' · ' + plan.copy.rooms(item.count)),
          request.estimate && `${plan.copy.summary}: ${startingPrice(locale, request.estimate.total)}`,
          request.estimate && plan.copy.disclaimer,
        ].filter(Boolean)
        const subject = encodeURIComponent(`${site.name} — ${quoteCopy.title}`)
        window.location.href = `mailto:${complexEmail}?subject=${subject}&body=${encodeURIComponent(details.join('\n'))}`
        setMessage(quoteCopy.composed)
        return
      }
    }

    if (contact) {
      const message = parseContactMessage(payload)
      if (!message?.topic) {
        setMessage(contact.invalid)
        return
      }

      if (!enabled) {
        const subject = encodeURIComponent(`${site.name} — ${eventLabel(message.topic)}`)
        const draft = encodeURIComponent(`${message.name} <${message.email}>\n\n${message.message}`)
        window.location.href = `mailto:${complexEmail}?subject=${subject}&body=${draft}`
        setMessage(contact.composed)
        return
      }
    }

    const body = JSON.stringify(payload)
    isSending.current = true
    setPending(true)
    setMessage('')

    try {
      if (submission.current?.body !== body) {
        const bytes = window.crypto.getRandomValues(new Uint8Array(18))
        submission.current = { body, key: Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('') }
      }

      const response = await fetch(enquiryPath, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': submission.current.key },
        body,
        signal: AbortSignal.timeout(15000),
      })
      const result = (await response.json()) as { success?: boolean; message?: string }
      if (response.ok && result.success === true) {
        setMessage(contact?.success ?? copy.success)
        form.reset()
        if (quoteCopy) setQuoteRevision((current) => current + 1)
        submission.current = null
      } else {
        const detail = locale === 'ru' ? result.message : contact
          ? (response.status === 400 ? contact.invalid : undefined)
          : copy.errors?.[response.status]
        setMessage(detail || contact?.deliveryError || copy.deliveryError)
      }
    } catch {
      setMessage(contact?.deliveryError ?? copy.deliveryError)
    } finally {
      isSending.current = false
      setPending(false)
    }
  }

  return (
    <form className={styles.form} method="post" action={enquiryPath} onSubmit={send} aria-busy={pending}>
      {!enabled && !quoteCopy && <p>{contact?.offline ?? copy.offline}</p>}
      <noscript><p>{contact ? <a href={`mailto:${complexEmail}`}>{complexEmail}</a> : copy.noScript}</p></noscript>
      <fieldset disabled={!interactive || !available || pending}>
        {quoteCopy && <EventQuoteFields key={quoteRevision} />}
        <div className={styles.fields}>
          {quoteCopy && <h3 className={styles.groupTitle}>
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="7" r="4" />
              <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
            </svg>
            {quoteCopy.contacts}
          </h3>}
          <label>{copy.name}<input name="name" autoComplete="name" minLength={2} maxLength={100} required /></label>
          {contact ? (
            <>
              <label>{contact.email}<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
              <label className={styles.fullWidthField}>{contact.topic}<select name="topic" defaultValue="" required>
                <option value="" disabled>{contact.selectTopic}</option>
                {eventOptions}
              </select></label>
              <label className={styles.fullWidthField}>{contact.message}<textarea name="message" rows={5} minLength={5} maxLength={contactMessageLimit} required /></label>
            </>
          ) : (
            <>
              <label>{copy.phone}<input name="phone" type="tel" autoComplete="tel" placeholder="+7 (999) 123-45-67" maxLength={24} required /></label>
              {!quoteCopy && <label>{copy.event}<select name="event" defaultValue="" required>
                <option value="" disabled>{copy.selectEvent}</option>
                {eventOptions}
              </select></label>}
              <label className={quoteCopy ? styles.fullWidthField : undefined}>{copy.callback}<select name="time">
                {callbackTimes.map((time) => <option key={time} value={time}>{copy.callbackOptions?.[time] ?? time}</option>)}
              </select></label>
            </>
          )}
        </div>
        {quoteCopy && <EventSummary locale={locale} />}
        <div className={styles.actions}>
          <label className={styles.consent}>
            <input type="checkbox" name="consent" required />
            <span>{copy.consentPrefix} <a href={`${documents}2025/09/soglasie-na-sajt-piczarita.pdf`} hrefLang="ru" target="_blank" rel="noreferrer">{copy.consentLink}</a></span>
          </label>
          <label className={styles.consent}>
            <input type="checkbox" name="policy" required />
            <span>{copy.policyPrefix} <a href={`${documents}2026/04/politika-obrabotki-pd-piczarita.pdf`} hrefLang="ru" target="_blank" rel="noreferrer">{copy.policyLink}</a></span>
          </label>
          <input className={styles.honeypot} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {!available ? (
            <a className="button" href={eventPhoneHref}>{copy.submit}</a>
          ) : (
            <button type="submit" className="button" disabled={Boolean(quoteCopy && (plan?.blockedVenue || !plan?.estimate))}>
              {pending ? copy.pending : quoteCopy ? (enabled ? quoteCopy.submit : quoteCopy.compose) : contact ? (enabled ? contact.submit : contact.compose) : copy.submit}
              {quoteCopy && <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 3 3 10.5l7.5 3L13.5 21 21 3Zm0 0L10.5 13.5" />
              </svg>}
            </button>
          )}
        </div>
      </fieldset>
      <p className={styles.status} role="status">{message}</p>
    </form>
  )
}
