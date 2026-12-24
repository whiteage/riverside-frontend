import { CertificatesPage, certificatesMetadata } from '@/components/hotel/certificates-page';

export const metadata = certificatesMetadata('ru');

export default function Page() {
  return <CertificatesPage locale="ru" />;
}
