import { homeMapCopy } from '@/lib/home-map-copy';
import type { Locale } from '@/lib/locales';
import data from '@/public/resort-map/content.json';
import en from '@/public/resort-map/locales/en.json';
import de from '@/public/resort-map/locales/de.json';
import zh from '@/public/resort-map/locales/zh.json';
import type { PageModel } from './layout';

const translations = { en, de, zh };
const illustrations = { ru: 'Иллюстрации', en: 'Illustrations', de: 'Illustrationen', zh: '示意图' };

export function mapContent(model: PageModel, locale: Locale) {
  const copy = homeMapCopy[locale];
  const places = locale === 'ru' ? undefined : translations[locale].locations;
  return {
    heading: model.section('heading', 'Заголовок карты', { title: copy.pageTitle, description: copy.pageDescription }),
    map: model.section('map', 'Интерактивная карта', {}),
    directory: model.section('directory', 'Места на карте и иллюстрации', {
      title: copy.pinsLabel,
      illustrations: illustrations[locale],
      locations: data.locations.map((place) => {
        const info = places?.[place.id as keyof typeof en.locations] ?? place;
        return {
          title: info.title,
          description: info.description,
          category: info.category,
          photos: place.media.map(({ webp }, index) => {
            const { alt, title } = info.media[index];
            return { src: '/resort-map/' + webp.split('?')[0], title, alt: alt || title };
          }),
        };
      }),
    }),
  };
}
