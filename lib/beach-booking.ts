import chairs from '@/data/beach-chairs.json'
import { bookingDateToday, dateStamp } from '@/lib/integrations/booking'

type BeachChair = {
  id: string
  category: 'standard' | 'vip'
  x: number
  y: number
  radius: number
}

export type BeachAvailability = {
  chairs: Partial<Record<string, 'held' | 'booked'>>
}

export type BeachOrder = {
  id: string
  date: string
  chairIds: string[]
  total: number
  expiresAt: number
  status: 'held' | 'booked' | 'cancelled' | 'expired'
}

export const beachChairs = chairs as BeachChair[]

export const beachPrices: Record<BeachChair['category'], number> = {
  standard: 2_500,
  vip: 10_500,
}

export function beachBookingLimits(todayDate = bookingDateToday()) {
  const today = new Date(todayDate)
  const year = today.getUTCFullYear()
  const month = today.getUTCMonth() + 2
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  const day = Math.min(today.getUTCDate(), lastDay)
  const advanceLimit = new Date(Date.UTC(year, month, day)).toISOString().slice(0, 10)
  const seasonStart = `${year}-06-01`
  const seasonEnd = `${year}-08-31`
  const min = todayDate < seasonStart ? seasonStart : todayDate
  const max = advanceLimit > seasonEnd ? seasonEnd : advanceLimit

  return min <= max ? { min, max } : null
}

export function isBeachBookingDate(value: unknown): value is string {
  if (typeof value !== 'string' || dateStamp(value) === null) return false
  const limits = beachBookingLimits()
  return limits !== null && value >= limits.min && value <= limits.max
}
