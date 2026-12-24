import { localizedPageParams, LocalePage, localePageMetadata } from '@/components/content/locale-page';

type Props = { params: Promise<{ slug: string[] }> };
export const generateStaticParams = localizedPageParams;

export async function generateMetadata({ params }: Props) {
  return localePageMetadata((await params).slug, 'zh');
}

export default async function Page({ params }: Props) {
  return <LocalePage slug={(await params).slug} locale="zh" />;
}
