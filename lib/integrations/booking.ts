export const bookingPath = '/booking/'

const bookingParameters = [
  'date',
  'nights',
  'adults',
  'children',
  'children-age',
  'room-type',
  'be-room',
  'be-offer',
  'special-offer',
  'arrival-date-offset',
  'arrival-day-of-week',
  'promo-code-plain',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'yclid',
]

export type BookingQuery = Record<string, string | string[] | undefined>

export function dateStamp(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null

  const stamp = Date.parse(value)
  if (!Number.isFinite(stamp) || new Date(stamp).toISOString().slice(0, 10) !== value) return null

  return stamp
}

export function nextBookingDate(value: string) {
  const stamp = dateStamp(value)
  return stamp === null ? '' : new Date(stamp + 86_400_000).toISOString().slice(0, 10)
}

export function bookingDateToday() {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Kaliningrad',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

export function bookingParametersFrom(query: BookingQuery) {
  const params = new URLSearchParams()

  for (const key of bookingParameters) {
    const value = query[key]
    if (typeof value === 'string' && value.length > 0 && value.length <= 200) params.set(key, value)
  }

  if (typeof query.date === 'string' && typeof query.departure === 'string') {
    const arrival = dateStamp(query.date)
    const departure = dateStamp(query.departure)
    if (arrival !== null && departure !== null && departure > arrival) {
      params.set('nights', String((departure - arrival) / 86_400_000))
    }
  }

  return params
}
