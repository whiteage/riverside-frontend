# Интеграция подарочных сертификатов RiverSide

**Вставьте код TravelLine в функцию [mountCertificates](./lib/integrations/travelline-certificates.ts).** Она получает готовый DOM-элемент `container` и язык `locale`. Один вызов обслуживает текущую языковую версию. До подключения в области содержимого есть только пустой `<div id="tl-certificates" data-locale="…"></div>`.

| Язык | URL | Маршрут в исходниках | Файл после сборки |
| --- | --- | --- | --- |
| Русский | [/certificates/](http://127.0.0.1:3000/certificates/) | [app/(ru)/certificates/page.tsx](./app/%28ru%29/certificates/page.tsx) | `out/certificates/index.html` |
| English | [/en/certificates/](http://127.0.0.1:3000/en/certificates/) | [app/en/certificates/page.tsx](./app/en/certificates/page.tsx) | `out/en/certificates/index.html` |
| Deutsch | [/de/certificates/](http://127.0.0.1:3000/de/certificates/) | [app/de/certificates/page.tsx](./app/de/certificates/page.tsx) | `out/de/certificates/index.html` |
| 中文 | [/zh/certificates/](http://127.0.0.1:3000/zh/certificates/) | [app/zh/certificates/page.tsx](./app/zh/certificates/page.tsx) | `out/zh/certificates/index.html` |

## Где вносить изменения

1. [Страница](./components/hotel/certificates-page.tsx) задаёт метаданные и выводит общий компонент для всех языков. Общая шапка и подвал остаются на месте.
2. [Компонент](./components/certificates/travelline-certificates.tsx) создаёт `#tl-certificates` и вызывает адаптер в `useEffect`. [Стили контейнера](./components/certificates/certificates.module.css) оставляют всю ширину страницы и позволяют форме расти по высоте.
3. [Адаптер](./lib/integrations/travelline-certificates.ts) предназначен для загрузчика и инициализации формы. Используйте подтверждённый код продажи сертификатов, публичные параметры объекта и поддерживаемые TravelLine языки. При необходимости сопоставьте `ru`, `en`, `de`, `zh` с кодами поставщика. Верните из функции очистку слушателей, экземпляра и добавленных узлов при смене страницы. Если загрузка асинхронная, отмените отложенную инициализацию при размонтировании.
4. [Путь и подписи навигации](./lib/certificates.ts) уже заданы. Изменения вносите в исходники. При каждой сборке содержимое `out/` создаётся заново.

## Проверка перед возвратом кода

- Уточните у TravelLine параметры модуля, разрешённые домены и тестовый режим. Конфигурация [бронирования номеров](./components/booking/booking-widget.tsx) относится к другой форме. Не подключайте её на странице сертификатов.
- Учитывайте выбор пользователя для внешних скриптов. На сайте есть [механизм согласия](./lib/analytics-consent.ts). В клиентский код и репозиторий можно добавлять только публичные параметры.
- Проверьте четыре адреса, переходы из меню, смену языка, возврат на страницу и отображение формы на телефоне. Должен появляться один экземпляр виджета. Протестируйте успешное и отменённое оформление в тестовом режиме поставщика.
- Верните изменения в исходниках вместе с перечнем необходимых публичных параметров и доменов. Сборка и тесты описаны в [README](./README.md).
