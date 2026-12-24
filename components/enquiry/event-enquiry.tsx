import { enquiryPath } from '@/lib/integrations/enquiry'
import type { Locale } from '@/lib/locales'
import { readContacts } from '@/content/read'
import { enquiryCopy } from './enquiry-copy'
import { EnquiryForm } from './enquiry-form'
import styles from './enquiry.module.css'

export async function EventEnquiry({ locale = 'ru', quote = false, content }: { locale?: Locale; quote?: boolean; content: { title: string; description: string } }) {
  const { eventPhone, eventPhoneHref, complexEmail } = await readContacts(locale)
  return (
    <section id="request" tabIndex={-1} className={`container ${styles.section} ${quote ? styles.quoteSection : ''}`.trimEnd()} aria-labelledby="event-enquiry-title">
      <div>
        <h2 id="event-enquiry-title">{content.title}</h2>
        <p>{content.description}</p>
        <a className={styles.phone} href={eventPhoneHref}>
          {quote && (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7.5 3.5H5a2 2 0 0 0-2 2c0 8.6 7 15.5 15.5 15.5a2 2 0 0 0 2-2v-2.5l-4.7-2-1.6 2a12.3 12.3 0 0 1-6.7-6.7l2-1.6z" />
            </svg>
          )}
          {quote && enquiryCopy[locale].submit}
          <span>{eventPhone}</span>
        </a>
      </div>
      <EnquiryForm enabled={Boolean(enquiryPath)} locale={locale} quote={quote} complexEmail={complexEmail} eventPhoneHref={eventPhoneHref} />
    </section>
  )
}
