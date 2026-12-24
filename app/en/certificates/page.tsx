import { CertificatesPage, certificatesMetadata } from '@/components/hotel/certificates-page';

export const metadata = certificatesMetadata('en');

export default function Page() {
  return <CertificatesPage locale="en" />;
}
