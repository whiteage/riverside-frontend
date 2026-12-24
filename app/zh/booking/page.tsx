import { pageSEO } from '@/content/metadata';
import { BookingPage, bookingMetadata } from '@/components/booking/booking-page';

export function generateMetadata() {
  return pageSEO('/booking/', 'zh', bookingMetadata('zh'));
}

export default function Page() {
  return <BookingPage locale="zh" />;
}
