import { hotelPolicies, type HotelPolicy } from '@/lib/hotel-privacy';
import type { Locale } from '@/lib/locales';
import styles from './content.module.css';

export const hotelPrivacyPolicyPdf = '/riverside/wp-content/uploads/2025/07/politika-konfidenczialnosti.pdf';

const original = {
  ru: 'Открыть оригинал (PDF)',
  en: 'Open the Russian original (PDF)',
  de: 'Russisches Original öffnen (PDF)',
  zh: '打开俄文原件（PDF）',
} satisfies Record<Locale, string>;

function paragraphs(text: string) {
  return text.split('\n').filter(line => line.trim()).map((line, i) => <p key={i}>{line}</p>);
}

export function HotelPrivacyPolicy({ title, locale, policy }: { title: string; locale: Locale; policy?: HotelPolicy }) {
  const copy = policy ?? hotelPolicies[locale];
  return (
    <details>
      <summary>{title}</summary>
      <a className={styles.policyOriginal} href={hotelPrivacyPolicyPdf} hrefLang="ru" target="_blank" rel="noreferrer">{original[locale]}</a>
      <article lang={locale} aria-label={copy.title} className={styles.policyTranscript}>
        <h3>{copy.title}</h3>
        {paragraphs(copy.intro)}
        {copy.sections.map((section, index) => (
          <section key={index}>
            <h4>{section.title}</h4>
            {paragraphs(section.body)}
          </section>
        ))}
      </article>
    </details>
  );
}
