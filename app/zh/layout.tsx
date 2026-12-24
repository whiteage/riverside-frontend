import type { ReactNode } from 'react';
import { layoutMetadata, SiteLayout } from '../site-layout';

export const metadata = layoutMetadata('zh');

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="zh">{children}</SiteLayout>;
}
