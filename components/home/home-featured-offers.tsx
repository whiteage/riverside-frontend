import { publishedCards } from '@/content/offers';
import { readContacts } from '@/content/read';
import type { offerCards } from '@/content/hotel';
import { localizedPath, type Locale } from '@/lib/locales';
import { OfferCard } from './offer-card';
import { ScrollRail } from './scroll-rail';
import styles from './home.module.css';
import landing from './landing.module.css';

const offerArrows = {
  ru: { previous: 'Предыдущее предложение', next: 'Следующее предложение' },
  en: { previous: 'Previous offer', next: 'Next offer' },
  de: { previous: 'Vorheriges Angebot', next: 'Nächstes Angebot' },
  zh: { previous: '上一项优惠', next: '下一项优惠' },
};

export async function HomeFeaturedOffers({ locale, copy }: { locale: Locale; copy: ReturnType<typeof offerCards> }) {
  const [cards, contacts] = await Promise.all([publishedCards(locale, true), readContacts(locale)]);
  if (!cards.length) return null;
  const title = copy.title!;
  const sizes = cards.length === 1 ? '(min-width: 95rem) 87rem, 92vw'
    : cards.length === 2 ? '(min-width: 95rem) 43rem, (min-width: 36rem) 45vw, 92vw'
    : '(min-width: 95rem) 28rem, (min-width: 48rem) 30vw, (min-width: 36rem) 45vw, 92vw';

  return (
    <section className={landing.section} id="offers" aria-labelledby="offers-title">
      <div className="container">
        <div className={`${landing.sectionHeader} ${landing.actionHeader}`}>
          <h2 className={`${landing.title} ${styles.homeOffersTitle}`} id="offers-title">
            {title}
          </h2>
          <a className={landing.textLink} href={localizedPath(contacts.offersUrl, locale)}>{copy.allOffers}</a>
        </div>
        <div className={styles.offerCarousel}>
          <ScrollRail label={title} variant="offers" arrows={offerArrows[locale]}>
            {cards.map(offer => (
              <OfferCard key={offer.id} href={offer.href} offer={offer} details={copy.details} locale={locale} sizes={sizes} />
            ))}
          </ScrollRail>
        </div>
      </div>
    </section>
  );
}
