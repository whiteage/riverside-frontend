import { pageSEO } from '@/content/metadata';
import { BookingPage, bookingMetadata } from '@/components/booking/booking-page'

export function generateMetadata() {
  return pageSEO('/booking/', 'ru', bookingMetadata());
}
export default function Page() {
  return <BookingPage />
}
