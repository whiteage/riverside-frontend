import { CertificatesPage, certificatesMetadata } from '@/components/hotel/certificates-page';

export const metadata = certificatesMetadata('zh');

export default function Page() {
  return <CertificatesPage locale="zh" />;
}
