'use client'

import { useSyncExternalStore, useState } from 'react'
import { bookingDateToday, bookingPath, nextBookingDate } from '@/lib/integrations/booking'
import { localizedPath, type Locale } from '@/lib/locales'
import styles from './booking.module.css'

const subscribe = () => () => {}

const bookingText = {
  ru: { label: 'Поиск номера', heading: 'Наличие номеров', arrival: 'Заезд', departure: 'Выезд', adults: 'Взрослые', search: 'Найти номер' },
  en: { label: 'Room search', heading: 'Check availability', arrival: 'Check-in', departure: 'Check-out', adults: 'Adults', search: 'Find a room' },
  de: { label: 'Zimmersuche', heading: 'Verfügbarkeit prüfen', arrival: 'Anreise', departure: 'Abreise', adults: 'Erwachsene', search: 'Zimmer suchen' },
  zh: { label: '搜索客房', heading: '查询空房', arrival: '入住日期', departure: '退房日期', adults: '成人', search: '查找客房' },
}

export function BookingSearch({ locale = 'ru' }: { locale?: Locale }) {
  const copy = bookingText[locale]
  const today = useSyncExternalStore(subscribe, bookingDateToday, () => '')
  const [arrival, setArrival] = useState<string | null>(null)
  const [departure, setDeparture] = useState<string | null>(null)
  const arrivalValue = arrival ?? today
  const departureMin = nextBookingDate(arrivalValue)

  return (
    <form className={styles.search} action={localizedPath(bookingPath, locale)} method="get" data-analytics="booking_search" aria-label={copy.label}>
      <h2 id="availability-heading" className={styles.searchHeading}>{copy.heading}</h2>
      <label>
        {copy.arrival}
        <input name="date" type="date" min={today || undefined} value={arrivalValue} required onChange={(event) => {
          const date = event.currentTarget.value
          const nextDate = nextBookingDate(date)
          setArrival(date)
          setDeparture((current) => current && current >= nextDate ? current : null)
        }} />
      </label>
      <label>
        {copy.departure}
        <input name="departure" type="date" min={departureMin || undefined} value={departure ?? departureMin} required onChange={(event) => setDeparture(event.currentTarget.value)} />
      </label>
      <label>
        {copy.adults}
        <select name="adults" defaultValue="2">
          {[1, 2, 3, 4, 5, 6].map((number) => <option key={number} value={number}>{number}</option>)}
        </select>
      </label>
      <button className="button" type="submit">{copy.search}</button>
    </form>
  )
}
