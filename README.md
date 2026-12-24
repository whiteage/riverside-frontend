# RiverSide · публичный сайт

Здесь собраны исходники клиентской части RiverSide и материалы сайта. В проекте 25 страниц на каждом из четырёх языков. Для просмотра готовой сборки достаточно статического HTTP-хостинга.

## Сертификаты TravelLine

Раздел «Подарочные сертификаты» доступен из мобильного меню и подвала сайта. На всех четырёх языках между шапкой и подвалом расположен пустой контейнер `#tl-certificates`. Модуль покупки пока не подключён.

| Язык | Путь на сайте | Файл страницы | HTML после сборки |
| --- | --- | --- | --- |
| Русский · `ru` | `/certificates/` | [`app/(ru)/certificates/page.tsx`](./app/%28ru%29/certificates/page.tsx) | `out/certificates/index.html` |
| English · `en` | `/en/certificates/` | [`app/en/certificates/page.tsx`](./app/en/certificates/page.tsx) | `out/en/certificates/index.html` |
| Deutsch · `de` | `/de/certificates/` | [`app/de/certificates/page.tsx`](./app/de/certificates/page.tsx) | `out/de/certificates/index.html` |
| 中文 · `zh` | `/zh/certificates/` | [`app/zh/certificates/page.tsx`](./app/zh/certificates/page.tsx) | `out/zh/certificates/index.html` |

Все четыре маршрута используют [общую страницу](./components/hotel/certificates-page.tsx) и [компонент контейнера](./components/certificates/travelline-certificates.tsx). Функция `mountCertificates` находится в [`lib/integrations/travelline-certificates.ts`](./lib/integrations/travelline-certificates.ts).

## Запуск

Используйте Node.js 24.22.3 и npm. Переменные окружения для запуска не нужны.

```sh
npm ci
npm run dev
```

Откройте [страницу сертификатов](http://127.0.0.1:3000/certificates/) или [главную](http://127.0.0.1:3000/). Если порт занят, используйте `npm run dev -- --port 3100`.

## Проверка и передача

```sh
npm run typecheck
npm run build
npm test
```

Сборка создаёт каталог `out/`. Разместите **его содержимое** в корне сайта с поддержкой `index.html` внутри каталогов. Открывайте через HTTP. Для локального просмотра при установленном Python подойдёт `python -m http.server 3100 --bind 127.0.0.1 --directory out`.

## Состав проекта

- `app/` содержит маршруты и общие стили, `components/` содержит компоненты интерфейса.
- `content/`, `data/` и `lib/` содержат встроенные тексты, меню, данные и клиентскую логику. Изменения, сохранённые только в базе рабочего сайта, в эту версию не попадают.
- `public/` содержит фотографии, видео, шрифты, документы и интерактивную карту.
- Панель управления, база данных, серверные обработчики, секреты и история основной разработки исключены. По умолчанию индексация отключена.
- Формы без сервера используют доступные контакты или почтовую программу. Схема пляжа работает в режиме просмотра, оформление заказа отключено. Карта использует локальные данные.
- Модуль бронирования номеров может загружать действующий сервис TravelLine после согласия пользователя. Для проверки интерфейса не оформляйте реальные заказы.
