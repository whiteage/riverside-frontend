'use client'

import { useEffect, useRef, useState } from 'react'
import { useAnalyticsChoice } from '@/lib/analytics-consent'
import type { Locale } from '@/lib/locales'
import styles from './booking.module.css'

type Command = ['setContext', string, Locale] | ['embed', string, { container: string }]
type BookingWindow = Window & { travelline?: { integration: { __cq: Command[]; __loader: boolean } } }
const widgetCopy = {
  ru: {
    frame: 'Бронирование номеров TravelLine', loading: 'Загружаем систему бронирования…',
    unavailable: 'Не удалось загрузить форму. Откройте TravelLine или позвоните в отель.',
  },
  en: {
    frame: 'TravelLine room booking', loading: 'Loading the booking system…',
    unavailable: 'The booking form could not load. Open TravelLine or call the hotel.',
  },
  de: {
    frame: 'Zimmerbuchung über TravelLine', loading: 'Das Buchungssystem wird geladen …',
    unavailable: 'Das Buchungsformular konnte nicht geladen werden. Öffnen Sie TravelLine oder rufen Sie das Hotel an.',
  },
  zh: {
    frame: 'TravelLine 客房预订', loading: '正在加载预订系统…',
    unavailable: '无法加载预订表单。请前往 TravelLine 或致电酒店。',
  },
}

type EmbedProps = { context: string; locale: Locale; search: string }

function BookingEmbed({ context, locale, search }: EmbedProps) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading')
  const copy = widgetCopy[locale]

  useEffect(() => {
    const element = frame.current
    if (!element) return
    let ready = false
    let disposeDocument: (() => void) | undefined
    const timeout = window.setTimeout(() => { if (!ready) setStatus('unavailable') }, 10_000)

    function initialize() {
      const doc = element?.contentDocument
      const host = element?.contentWindow as BookingWindow | null
      const container = doc?.getElementById('tl-booking-form')
      if (!element || !host || !doc || !container || disposeDocument) return
      doc.documentElement.lang = locale
      doc.title = copy.frame

      // TravelLine connects the form after its scripts have run. Creating an iframe also succeeds on network errors.
      const onMessage = (event: MessageEvent) => {
        if (typeof event.data !== 'string' || !event.data.startsWith('!TL!') || !event.data.includes('"_method":"connect"')) return
        const booking = Array.from(container.querySelectorAll<HTMLIFrameElement>('iframe[src]'))
          .find((child) => child.contentWindow === event.source)
        if (!booking || event.origin !== new URL(booking.src).origin) return
        booking.title ||= copy.frame
        ready = true
        setStatus('ready')
        host.removeEventListener('message', onMessage)
      }
      host.addEventListener('message', onMessage)
      const resize = new ResizeObserver(() => {
        element.style.height = Math.ceil(doc.body.getBoundingClientRect().height) + 'px'
      })
      resize.observe(doc.body)
      disposeDocument = () => {
        host.removeEventListener('message', onMessage)
        resize.disconnect()
      }
      if (host.travelline) return
      host.travelline = { integration: { __cq: [
        ['setContext', context, locale],
        ['embed', 'booking-form', { container: 'tl-booking-form' }],
        ['embed', 'booking-cart', { container: 'tl-booking-cart' }],
      ], __loader: true } }
      const script = doc.createElement('script')
      script.src = 'https://ibe.tlintegration.com/integration/loader.js'
      script.async = true
      script.onerror = () => setStatus('unavailable')
      doc.head.append(script)
    }
    element.addEventListener('load', initialize)
    initialize()
    return () => {
      element.removeEventListener('load', initialize)
      window.clearTimeout(timeout)
      disposeDocument?.()
    }
  }, [context, copy.frame, locale])

  return (
    <div className={styles.widget} data-status={status} aria-busy={status === 'loading'}>
      <iframe ref={frame} className={styles.bookingFrame} src={'/travelline-embed.html' + search}
        title={copy.frame} hidden={status === 'unavailable'} />
      <p className={status === 'loading' ? styles.loading : undefined} role="status">
        {status === 'loading' && copy.loading}
        {status === 'unavailable' && copy.unavailable}
      </p>
    </div>
  )
}

export function BookingWidget(props: EmbedProps) {
  const choice = useAnalyticsChoice()
  return choice === 'allow' ? <BookingEmbed key={props.search} {...props} /> : null
}
