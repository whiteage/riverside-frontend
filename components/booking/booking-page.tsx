import { Suspense } from 'react'
import { readContacts } from '@/content/read'
import { readRooms } from '@/content/rooms'
import { BreadcrumbJsonLd } from '@/components/breadcrumbs'
import { shellText } from '@/lib/site-shell-copy'
import { bookingPath } from '@/lib/integrations/booking'
import { localizedPath, type Locale } from '@/lib/locales'
import { pageMetadata } from '@/lib/seo'
import { BookingSelection, BookingWithQuery } from './booking-selection'
import styles from './booking.module.css'

import { bookingCopy } from './booking-copy'

export function bookingMetadata(locale: Locale = 'ru') {
  const { metaTitle, metaDescription } = bookingCopy[locale]
  return pageMetadata(metaTitle, metaDescription, bookingPath, undefined, locale)
}

export async function BookingPage({ locale = 'ru' }: { locale?: Locale }) {
  const [rooms, contacts] = await Promise.all([readRooms(locale), readContacts(locale)])
  const copy = bookingCopy[locale]
  const props = { locale, rooms, hotelPhone: contacts.hotelPhone, hotelPhoneHref: contacts.hotelPhoneHref }

  return (
    <section className={`container ${styles.bookingPage}`}>
      <BreadcrumbJsonLd
        items={[
          { label: shellText[locale].home, href: localizedPath('/', locale) },
          { label: copy.hotel, href: localizedPath('/hotel/', locale) },
          { label: copy.title },
        ]}
      />
      <Suspense fallback={<BookingSelection {...props} />}>
        <BookingWithQuery {...props} />
      </Suspense>
    </section>
  )
}
