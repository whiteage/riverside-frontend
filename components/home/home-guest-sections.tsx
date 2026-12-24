import { CoverImage } from '@/components/cover-image';
import type { directionCopy } from './direction-copy';
import { homeSections as sections } from '@/lib/page-photos';
import { localizedPath, type Locale } from '@/lib/locales';
import type { homeContent } from '@/content/hotel';
import { readContacts } from '@/content/read';
import { contactFields } from '@/content/contacts';
import { validLink } from '@/content/layout';
import styles from './landing.module.css';

export async function HomeGuestSections({ locale, copy, prices, beachVisible }: {
  locale: Locale; copy: ReturnType<typeof homeContent>['activities'];
  prices: ReturnType<typeof directionCopy>['prices']; beachVisible: boolean;
}) {
  const contacts = await readContacts(locale);
  const destinations = { hotel: contacts.hotelUrl, events: contacts.eventsUrl, beach: contacts.beachUrl, bath: contacts.bathWebsite };
  function tagLink(href: string) {
    if (href === contactFields.steamUrl[1]) return contacts.steamUrl;
    if (href === contactFields.privateBathsUrl[1]) return contacts.privateBathsUrl;
    if (href === contactFields.bathWebsite[1]) return contacts.bathWebsite;
    return href && validLink(href) ? localizedPath(href, locale) : '#';
  }


  return (
    <nav className={`container ${styles.resortSections}`} id="resort-sections" aria-labelledby="resort-sections-title">
      <div className={styles.sectionHeader}>
        <h2 className={styles.title} id="resort-sections-title">{copy.title}</h2>
        <a className={styles.textLink} href={localizedPath('/gallery/', locale)}>{copy.gallery}</a>
      </div>
      <ul className={styles.resortSectionGrid} role="list" data-count={beachVisible ? 4 : 3}>
        {sections.map(({ key }, index) => {
          if (key === 'beach' && !beachVisible) return null;
          const { title, description, button: action, photo, tags } = copy.cards[index];
          return (
            <li key={key}>
              <article className={`${styles.resortSectionCard} interactive-card`}>
                <div className={styles.featurePhoto}>
                  <CoverImage src={photo.src} alt={photo.alt} sizes={beachVisible ? "(min-width: 58rem) 23vw, (min-width: 36rem) 46vw, 92vw" : "(min-width: 48rem) 31vw, 92vw"} />
                </div>
                <div className={styles.resortSectionCopy}>
                  <div className={styles.resortSectionIntro}>
                    <h3>{title}</h3>
                    {tags.length > 0 && <div className={styles.resortSectionTags}>
                      {tags.map(({ id, title, href }) => (
                        <a key={id} href={tagLink(href)}>{title}</a>
                      ))}
                    </div>}
                    <p>{description}</p>
                  </div>
                  {prices[key] && <p className={styles.resortSectionPrice}>{prices[key]}</p>}
                  <a className={`button button--accent-outline ${styles.resortSectionAction}`} href={localizedPath(destinations[key], locale)}>{action}</a>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
