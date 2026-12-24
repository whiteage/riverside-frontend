'use client';

import Script from 'next/script';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { saveAnalyticsChoice, useAnalyticsChoice, type AnalyticsChoice } from '@/lib/analytics-consent';
import { localizedPath, pathWithoutLocale, type Locale } from '@/lib/locales';
import styles from './site-analytics.module.css';

const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'yclid'];
type Metrika = (id: number, method: string, ...args: unknown[]) => void;

const analyticsText = {
  ru: {
    title: 'Файлы cookie',
    description: 'С вашего согласия мы подключаем Яндекс Метрику и встроенную форму TravelLine с аналитикой. Забронировать номер по ссылке можно при любом выборе.',
    legal: 'Правовая информация',
    allow: 'Принять все',
    deny: 'Отклонить',
    customize: 'Настроить',
    settings: 'Настройки cookie',
    necessary: 'Необходимые cookie',
    necessaryDescription: 'Сохраняют ваши настройки и обеспечивают работу основных функций сайта.',
    alwaysOn: 'Всегда включены',
    analytics: 'Аналитические cookie',
    analyticsDescription: 'Яндекс Метрика учитывает посещения сайта. Встроенная форма TravelLine также использует аналитику.',
    cancel: 'Отмена',
    save: 'Сохранить выбор',
  },
  en: {
    title: 'Cookies',
    description: 'With your permission, we load Yandex Metrica and the TravelLine booking form with analytics. You can always book using the direct link.',
    legal: 'Legal information',
    allow: 'Accept all',
    deny: 'Decline',
    customize: 'Customize',
    settings: 'Cookie settings',
    necessary: 'Essential cookies',
    necessaryDescription: 'These save your preferences and support the website’s basic features.',
    alwaysOn: 'Always active',
    analytics: 'Analytics cookies',
    analyticsDescription: 'Yandex Metrica records site visits. The embedded TravelLine booking form also uses analytics.',
    cancel: 'Cancel',
    save: 'Save preferences',
  },
  de: {
    title: 'Cookies',
    description: 'Mit Ihrer Einwilligung laden wir Yandex Metrica und das TravelLine-Buchungsformular mit Analysefunktionen. Der direkte Buchungslink ist immer verfügbar.',
    legal: 'Rechtliche Informationen',
    allow: 'Alle akzeptieren',
    deny: 'Ablehnen',
    customize: 'Anpassen',
    settings: 'Cookie-Einstellungen',
    necessary: 'Notwendige Cookies',
    necessaryDescription: 'Sie speichern Ihre Einstellungen und ermöglichen die Grundfunktionen der Website.',
    alwaysOn: 'Immer aktiv',
    analytics: 'Analyse-Cookies',
    analyticsDescription: 'Yandex Metrica erfasst Websitebesuche. Das eingebettete TravelLine-Buchungsformular verwendet ebenfalls Analysedienste.',
    cancel: 'Abbrechen',
    save: 'Auswahl speichern',
  },
  zh: {
    title: 'Cookie',
    description: '经您同意，我们会加载 Yandex Metrica 和带有统计功能的 TravelLine 预订表单。无论您如何选择，都可以通过链接预订。',
    legal: '法律信息',
    allow: '全部接受',
    deny: '拒绝',
    customize: '自定义',
    settings: 'Cookie 设置',
    necessary: '必要的 Cookie',
    necessaryDescription: '保存您的偏好设置，并支持网站的基本功能。',
    alwaysOn: '始终启用',
    analytics: '分析类 Cookie',
    analyticsDescription: 'Yandex Metrica 会统计网站访问。嵌入的 TravelLine 预订表单也使用统计服务。',
    cancel: '取消',
    save: '保存偏好',
  },
};

function metrika() {
  return (window as Window & { ym?: Metrika }).ym;
}

function prepareMetrika() {
  const browser = window as Window & { ym?: Metrika };
  if (browser.ym) return;

  const queue: IArguments[] = [];
  browser.ym = Object.assign(function () { queue.push(arguments); }, { a: queue, l: Date.now() });
}

export function SiteAnalytics({ counter, locale = 'ru' }: { counter: number | null; locale?: Locale }) {
  const choice = useAnalyticsChoice();
  const [loaded, setLoaded] = useState(false);
  const [analyticsSelected, setAnalyticsSelected] = useState(false);
  const [ready, setReady] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const bannerTitle = useId();
  const settingsId = useId();
  const active = useRef(false);
  const lastHit = useRef('');
  const pathname = usePathname();
  const copy = analyticsText[locale];
  useEffect(() => {
    if (counter && choice === 'allow') prepareMetrika();
    setReady(true);
  }, [choice, counter]);

  function choose(value: AnalyticsChoice) {
    saveAnalyticsChoice(value);
    dialog.current?.close();
  }

  function openSettings() {
    setAnalyticsSelected(choice === 'allow');
    dialog.current?.showModal();
  }

  useEffect(() => {
    if (!counter || choice !== 'allow' || !loaded) return;
    const ym = metrika();
    if (!ym) return;
    ym(counter, 'init', { defer: true, webvisor: false, clickmap: false, trackLinks: false });
    active.current = true;

    const trackBooking = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (event.type === 'submit' && target.matches('form[data-analytics="booking_search"]')) ym(counter, 'reachGoal', 'booking_search');
      if (event.type === 'click') {
        const link = target.closest<HTMLAnchorElement>('a[href^="/"]');
        if (link?.origin === window.location.origin && pathWithoutLocale(link.pathname).startsWith('/booking/')) ym(counter, 'reachGoal', 'booking_click');
      }
    };

    document.addEventListener('click', trackBooking);
    document.addEventListener('submit', trackBooking);
    return () => {
      document.removeEventListener('click', trackBooking);
      document.removeEventListener('submit', trackBooking);
      ym(counter, 'destruct');
      active.current = false;
      lastHit.current = '';
    };
  }, [choice, counter, loaded]);

  useEffect(() => {
    if (!counter || !active.current || !pathname || lastHit.current === pathname) return;
    lastHit.current = pathname;
    const page = new URL(pathname, window.location.origin);
    const query = new URLSearchParams(window.location.search);
    for (const key of campaignKeys) {
      const value = query.get(key);
      if (value) page.searchParams.set(key, value);
    }
    metrika()?.(counter, 'hit', page.href);
  }, [choice, counter, loaded, pathname]);

  return (
    <>
      {counter && choice === 'allow' && <Script src="https://mc.yandex.ru/metrika/tag.js" strategy="afterInteractive" onReady={() => setLoaded(true)} />}
      {ready && (
        <>
          {choice === null ? createPortal(
            <aside className={styles.banner} aria-labelledby={bannerTitle}>
              <div className={`container ${styles.panel}`}>
                <div>
                  <p className={styles.title} id={bannerTitle}>{copy.title}</p>
                  <p className={styles.description}>{copy.description}</p>
                  <a className={styles.privacy} href={localizedPath('/pravovaya-informacziya/', locale)}>{copy.legal}</a>
                </div>
                <div className={styles.actions}>
                  <button className="button button--outline" type="button" onClick={() => choose('deny')}>{copy.deny}</button>
                  <button className="button" type="button" onClick={() => choose('allow')}>{copy.allow}</button>
                  <button className={styles.textButton} type="button" aria-haspopup="dialog" aria-controls={settingsId} onClick={openSettings}>
                    {copy.customize}
                  </button>
                </div>
              </div>
            </aside>, document.body
          ) : (
            <button className={`${styles.textButton} ${styles.footerButton}`} type="button" aria-haspopup="dialog" aria-controls={settingsId} onClick={openSettings}>
              {copy.settings}
            </button>
          )}

          <dialog id={settingsId} ref={dialog} className={styles.dialog} aria-labelledby={`${settingsId}-title`}>
            <p className={styles.title} id={`${settingsId}-title`}>{copy.settings}</p>
            <div className={styles.categories}>
              <div className={`${styles.category} ${styles.necessary}`}>
                <div>
                  <strong>{copy.necessary}</strong>
                  <p>{copy.necessaryDescription}</p>
                </div>
                <span className={styles.alwaysOn}>{copy.alwaysOn}</span>
              </div>
              <label className={`${styles.category} ${styles.analytics}`}>
                <span>
                  <strong id={`${settingsId}-analytics`}>{copy.analytics}</strong>
                  <span className={styles.categoryDescription} id={`${settingsId}-description`}>{copy.analyticsDescription}</span>
                </span>
                <input type="checkbox" checked={analyticsSelected} onChange={(event) => setAnalyticsSelected(event.currentTarget.checked)}
                  aria-labelledby={`${settingsId}-analytics`} aria-describedby={`${settingsId}-description`} />
              </label>
            </div>
            <a className={styles.privacy} href={localizedPath('/pravovaya-informacziya/', locale)}>{copy.legal}</a>
            <div className={styles.dialogActions}>
              <button className="button button--outline" type="button" onClick={() => dialog.current?.close()}>{copy.cancel}</button>
              <button className="button" type="button" onClick={() => choose(analyticsSelected ? 'allow' : 'deny')}>{copy.save}</button>
            </div>
          </dialog>
        </>
      )}
    </>
  );
}
