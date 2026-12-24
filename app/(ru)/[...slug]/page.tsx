import { ContentRoute, contentMetadata } from '@/components/content/content-route';
import { contentPages, isArchivedOffer } from '@/lib/content-pages';

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return contentPages.filter(({ path }) => !isArchivedOffer(path)).map(({ path }) => ({ slug: path.slice(1, -1).split('/') }));
}

export async function generateMetadata({ params }: Props) {
  return contentMetadata((await params).slug, 'ru');
}

export default async function Page({ params }: Props) {
  return <ContentRoute slug={(await params).slug} locale="ru" />;
}
