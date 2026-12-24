import type { homeContent } from '@/content/hotel';
import { localizedPath, type Locale } from '@/lib/locales';
import styles from './landing.module.css';

export function HomeOverview({ copy, locale }: { copy: ReturnType<typeof homeContent>['overview']; locale: Locale }) {

  return (
    <section className={styles.welcome} id="hotel-overview" aria-labelledby="hotel-overview-title">
      <div className="container">
        <div className={styles.welcomeGrid}>
          <div>
            <p className={styles.welcomeLabel}>
              <svg width="40" height="18" viewBox="0 0 40 18" fill="none" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                <path d="M2 6C13 -5 25 14 38 3" stroke="var(--button-accent)" />
                <path d="M2 14C13 3 25 22 38 11" stroke="var(--accent)" />
              </svg>
              {copy.label}
            </p>
            <h2 className={styles.welcomeTitle} id="hotel-overview-title">
              {copy.title} <span>{copy.line}</span>
            </h2>
          </div>
          <div className={styles.welcomeCopy}>
            {copy.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        {copy.facts.length > 0 && <ul className={styles.welcomeFacts} role="list">
          {copy.facts.map(({ id, title, note, href }) => (
            <li key={id}>
              <strong>{href ? <a className={styles.textLink} href={localizedPath(href, locale)}>{title}</a> : title}</strong>
              {note && <span>{note}</span>}
            </li>
          ))}
        </ul>}
      </div>
    </section>
  );
}
