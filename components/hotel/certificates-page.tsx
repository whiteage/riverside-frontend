import { certificatePath, certificateTitles } from '@/lib/certificates';
import type { Locale } from '@/lib/locales';
import { pageMetadata } from '@/lib/seo';
import { TravelLineCertificates } from '@/components/certificates/travelline-certificates';

export function certificatesMetadata(locale: Locale) {
  const title = certificateTitles[locale];
  return pageMetadata(title, title + ' — RiverSide Country Club', certificatePath, undefined, locale);
}

// One page for all four languages. The public layout supplies the header and footer.
export function CertificatesPage({ locale }: { locale: Locale }) {
  return <TravelLineCertificates locale={locale} />;
}
