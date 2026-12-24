import type { Locale } from '@/lib/locales';

/**
 * TravelLine — единственная точка подключения покупки сертификатов.
 * См. CERTIFICATES.md. Контейнер уже находится в DOM на момент вызова.
 * Верните функцию очистки обработчиков и экземпляра виджета при смене страницы.
 */
export function mountCertificates(container: HTMLElement, locale: Locale): void | (() => void) {
  // Вставьте сюда инициализацию из кода TravelLine для сертификатов.
  // До получения кода оставляем контейнер пустым и не выполняем сетевых запросов.
}
