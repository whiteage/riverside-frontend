# Подарочные сертификаты RiverSide

[Адреса страниц и пути к файлам для всех четырёх языков](./README.md#сертификаты-travelline)

В разделе сохранены общая шапка и подвал сайта. Область для формы покупки занимает всю ширину страницы. Сейчас она пустая.

| Файл | Назначение |
| --- | --- |
| [`components/hotel/certificates-page.tsx`](./components/hotel/certificates-page.tsx) | Общая страница и метаданные |
| [`components/certificates/travelline-certificates.tsx`](./components/certificates/travelline-certificates.tsx) | Контейнер `#tl-certificates` с языком страницы в атрибуте `data-locale` |
| [`components/certificates/certificates.module.css`](./components/certificates/certificates.module.css) | Ширина и минимальная высота контейнера |
| [`lib/integrations/travelline-certificates.ts`](./lib/integrations/travelline-certificates.ts) | Пустая функция `mountCertificates(container, locale)` |
| [`lib/certificates.ts`](./lib/certificates.ts) | Путь раздела и названия на четырёх языках |
