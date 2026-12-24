import { pageSEO } from '@/content/metadata';
import { BookingPage, bookingMetadata } from '@/components/booking/booking-page';

export function generateMetadata() {
  return pageSEO('/booking/', 'en', bookingMetadata('en'));
}

export default function Page() {
  return <BookingPage locale="en" />;
}
