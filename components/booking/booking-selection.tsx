'use client'

import { useSearchParams } from 'next/navigation'
import { roomRate, type Room } from '@/components/hotel/hotel-copy'
import { bookingRoom, lowestRoom } from '@/content/room-data'
import { bookingParametersFrom, type BookingQuery } from '@/lib/integrations/booking'
import { localizedPath, type Locale } from '@/lib/locales'
import { BookingWidget } from './booking-widget'
import { bookingCopy } from './booking-copy'
import styles from './booking.module.css'

type SelectionProps = { locale: Locale; rooms: Room[]; hotelPhone: string; hotelPhoneHref: string }

export function BookingWithQuery(props: SelectionProps) {
  const search = useSearchParams()
  return <BookingSelection {...props} query={Object.fromEntries(search)} />
}

export function BookingSelection({ locale, rooms, hotelPhone, hotelPhoneHref, query = {} }: SelectionProps & { query?: BookingQuery }) {
  const copy = bookingCopy[locale]
  const params = bookingParametersFrom(query)
  const room = bookingRoom(rooms, params)
  const rate = params.has('room-type') || params.has('be-room') ? room : lowestRoom(rooms)

  const context = process.env.NEXT_PUBLIC_TRAVELLINE_CONTEXT?.trim() || 'TL-INT-riverside-relax'
  const direct = new URL('https://booking.travelline.ru/')
  direct.searchParams.set('hotel', '6668')
  direct.searchParams.set('language', locale)
  for (const [key, value] of params) {
    if (!key.startsWith('utm_') && key !== 'yclid') direct.searchParams.set(key, value)
  }
  const returnPath = localizedPath(room ? `/hotel/${room.slug}/` : '/hotel/#rooms', locale)

  return (
    <>
      <header className={styles.pageIntro}>
        <p className={styles.pageEyebrow}>{copy.hotel}</p>
        <h1>{copy.title}</h1>
        {rate && !params.has('date') && (
          <p className={styles.pageDescription}>
            {room && <>{room.title} · </>}
            <strong>{roomRate(locale, rate)}</strong>
          </p>
        )}
        <p className={styles.pageDescription}>{copy.description}</p>
      </header>

      <div className={styles.bookingActions}>
        <a className="button" rel="noreferrer" href={direct.href}>
          {copy.open}
        </a>
        <a href={returnPath}>{room ? copy.room : copy.rooms}</a>
      </div>
      <p className={styles.support}>
        {copy.support} <a href={hotelPhoneHref}>{hotelPhone}</a>
      </p>
      <BookingWidget key={locale} context={context} locale={locale} search={params.size ? `?${params}` : ''} />
    </>
  )
}
