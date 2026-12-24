import { pageSEO } from '@/content/metadata';
import { HomePage, homeMetadata } from '@/components/home/home-page';

export function generateMetadata() {
  return pageSEO('/', 'de', homeMetadata('de'));
}

export default function Page() {
  return <HomePage locale="de" />;
}
