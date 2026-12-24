import { pageSEO } from '@/content/metadata';
import { MapPage } from '@/components/home/map-page';
import { mapMetadata } from '@/lib/seo';

export function generateMetadata() {
  return pageSEO('/map/', 'zh', mapMetadata('zh'));
}

export default function Page() {
  return <MapPage locale="zh" />;
}
