import { type Locale } from '@/lib/locales';
import { type SeoText } from './seo-fields';

export type Directions = {
  beachVisible?: boolean;
  hotelPrice?: number | null;
  beachPrice?: number | null;
  bathPrice?: number | null;
  eventsPrice?: number | null;
  certificates?: Partial<Record<Locale, SeoText>>;
};
