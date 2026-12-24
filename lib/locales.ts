export const locales = ['ru', 'en', 'de', 'zh'] as const;
export type Locale = (typeof locales)[number];

export const languageNames: Record<Locale, string> = { ru: 'Русский', en: 'English', de: 'Deutsch', zh: '简体中文' };

export function pathWithoutLocale(path: string) {
  const match = path.match(/^\/(?:en|de|zh)(?=\/|[?#]|$)/);
  if (!match) return path;
  const rest = path.slice(match[0].length);
  return rest.startsWith('/') ? rest : `/${rest}`;
}

export function localizedPath(path: string, locale: Locale) {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const [pathname] = path.split(/[?#]/, 1);
  if (/^\/(?:api|assets|media|riverside|wp-content|_next)(?:\/|$)|\.[^/]+$/.test(pathname)) return path;
  const original = pathWithoutLocale(path);
  return locale === 'ru' ? original : `/${locale}${original}`;
}

export function languageAlternates(path: string) {
  return { ru: localizedPath(path, 'ru'), en: localizedPath(path, 'en'), de: localizedPath(path, 'de'), zh: localizedPath(path, 'zh'), 'x-default': localizedPath(path, 'ru') };
}
