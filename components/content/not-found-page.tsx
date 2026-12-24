import { localizedPath, type Locale } from '@/lib/locales';

const copy = {
  ru: ['Страница не найдена', 'Посмотрите номера в отеле или вернитесь на главную страницу комплекса.', 'Номера отеля', 'На главную'],
  en: ['Page not found', 'Explore our hotel rooms or return to the RiverSide homepage.', 'Hotel rooms', 'Back to home'],
  de: ['Seite nicht gefunden', 'Entdecken Sie unsere Hotelzimmer oder kehren Sie zur RiverSide-Startseite zurück.', 'Hotelzimmer', 'Zur Startseite'],
  zh: ['页面未找到', '浏览酒店客房，或返回 RiverSide 首页。', '酒店客房', '返回首页'],
};

export function NotFoundPage({ locale }: { locale: Locale }) {
  const [title, description, rooms, home] = copy[locale];
  return (
    <section className="container error-page">
      <h1>{title}</h1>
      <p>{description}</p>
      <div>
        <a className="button" href={localizedPath('/hotel/', locale)}>{rooms}</a>
        <a className="button button--outline" href={localizedPath('/', locale)}>{home}</a>
      </div>
    </section>
  );
}
