import { pageSEO } from '@/content/metadata';
import { HotelPage, hotelMetadata } from '@/components/hotel/hotel-page';

export function generateMetadata() {
  return pageSEO('/hotel/', 'ru', hotelMetadata());
}

export default function Page() {
  return <HotelPage />;
}
