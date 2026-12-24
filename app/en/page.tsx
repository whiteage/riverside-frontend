import { pageSEO } from '@/content/metadata';
import { HomePage, homeMetadata } from '@/components/home/home-page';

export function generateMetadata() {
  return pageSEO('/', 'en', homeMetadata('en'));
}

export default function Page() {
  return <HomePage locale="en" />;
}
