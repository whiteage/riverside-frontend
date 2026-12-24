import { pageSEO } from '@/content/metadata';
import { HomePage, homeMetadata } from '@/components/home/home-page';

export function generateMetadata() {
  return pageSEO('/', 'ru', homeMetadata('ru'));
}

export default function Page() {
  return <HomePage locale="ru" />;
}
