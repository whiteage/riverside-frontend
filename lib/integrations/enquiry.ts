import { calculateEventBudget, defaultPricing, type EventBudget } from '@/lib/event-budget'
import { exceedsCapacity, parseEventQuote, type EventQuote } from '@/lib/event-quote'

export const eventTypes = ['Новый год', 'Свадьба', 'Банкет', 'Корпоративное мероприятие', 'День рождения', 'Выпускной', 'Другое']

export const callbackTimes = ['Как можно быстрее', 'С 10:00 до 12:00', 'С 12:00 до 14:00', 'С 14:00 до 16:00', 'С 16:00 до 18:00', 'С 18:00 до 20:00']

export const enquiryPath = process.env.NEXT_PUBLIC_ENQUIRY_PATH?.trim() || ''
export const contactMessageLimit = 1000
export type EnquiryKind = 'event' | 'contact'

type Sender = {
  name: string
  consent: true
  policy: true
}

type EventRequest = Sender & {
  phone: string
  event: string
  time: string
  quote?: EventQuote
  estimate?: EventBudget
}

export function isMailboxAddress(value: string) {
  return value.length <= 254
    && !/[\s<>,;:()\[\]"\\\u0000-\u001f\u007f]/u.test(value)
    && /^[^@]+@[^@]+\.[^@]+$/.test(value)
}

function parseSender(value: Record<string, unknown>): Sender | null {
  const { name, consent, policy, website } = value
  if (typeof name !== 'string' || name.length > 100 || name.trim().length < 2 || /[\u0000-\u001f\u007f]/.test(name)) return null
  if (consent !== true || policy !== true || website !== '') return null
  return { name: name.trim(), consent, policy }
}

export function parseEventRequest(value: unknown, pricing = defaultPricing): EventRequest | null {
  if (!value || typeof value !== 'object') return null

  const data = value as Record<string, unknown>
  const sender = parseSender(data)
  const { phone, event, time } = data
  if (!sender) return null
  if (typeof phone !== 'string' || !/^\+?[\d ().-]{10,24}$/.test(phone.trim())) return null
  const quote = data.quote === undefined ? undefined : parseEventQuote(data.quote, pricing)
  if (quote === null || typeof event !== 'string' || (!quote && !eventTypes.includes(event))) return null
  if (quote && exceedsCapacity(quote, event, pricing)) return null
  if (typeof time !== 'string' || !callbackTimes.includes(time)) return null

  const digits = phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) return null

  // Only calculate totals from validated choices, including when handling a webhook submission.
  const estimate = quote ? calculateEventBudget(event, quote.guests, quote.extras, pricing) : null
  if (quote && !estimate) return null
  return { ...sender, phone: phone.trim(), event: estimate?.main.name ?? event, time, ...(quote && { quote }), ...(estimate && { estimate }) }
}

export function parseContactMessage(value: unknown) {
  if (!value || typeof value !== 'object') return null

  const data = value as Record<string, unknown>
  const sender = parseSender(data)
  const { email, topic, message } = data
  if (!sender) return null
  if (typeof email !== 'string' || email.length > 254 || !isMailboxAddress(email.trim())) return null
  if (topic !== undefined && (typeof topic !== 'string' || !eventTypes.includes(topic))) return null
  if (typeof message !== 'string' || message.length > contactMessageLimit || message.trim().length < 5 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(message)) return null

  return { ...sender, email: email.trim(), topic, message: message.trim() }
}
