import type { ReactNode } from 'react';
import { layoutMetadata, SiteLayout } from '../site-layout';

export const metadata = layoutMetadata('ru');

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="ru">{children}</SiteLayout>;
}
