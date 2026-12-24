import { pageSEO } from '@/content/metadata';
import { MapPage } from '@/components/home/map-page';
import { mapMetadata } from '@/lib/seo';

export function generateMetadata() {
  return pageSEO('/map/', 'de', mapMetadata('de'));
}

export default function Page() {
  return <MapPage locale="de" />;
}
