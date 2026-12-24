import { CertificatesPage, certificatesMetadata } from '@/components/hotel/certificates-page';

export const metadata = certificatesMetadata('de');

export default function Page() {
  return <CertificatesPage locale="de" />;
}
