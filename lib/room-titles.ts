import type { Locale } from './locales';

const roomTitles: Record<Exclude<Locale, 'ru'>, Record<string, string>> = {
  en: {
    standart: 'Standard', uluchshennyy: 'Superior', komfort: 'Comfort',
    'junior-suite': 'Junior Suite', 'junior-suite-2': 'Junior Suite 2', 'junior-suite-3': 'Junior Suite 3',
    'family-suite': 'Family Suite', 'suite-river': 'River View Suite',
  },
  de: {
    standart: 'Standardzimmer', uluchshennyy: 'Superior-Zimmer', komfort: 'Komfortzimmer',
    'junior-suite': 'Junior Suite', 'junior-suite-2': 'Junior Suite 2', 'junior-suite-3': 'Junior Suite 3',
    'family-suite': 'Familiensuite', 'suite-river': 'Suite mit Flussblick',
  },
  zh: {
    standart: '标准客房', uluchshennyy: '高级客房', komfort: '舒适客房',
    'junior-suite': '小型套房', 'junior-suite-2': '小型套房 2', 'junior-suite-3': '小型套房 3',
    'family-suite': '家庭套房', 'suite-river': '河景套房',
  },
};

export function roomTitleForLocale(locale: Locale, room: { slug: string; title: string }) {
  return locale === 'ru' ? room.title : roomTitles[locale][room.slug] ?? room.title;
}
