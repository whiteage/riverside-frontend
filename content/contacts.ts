import { certificatePath } from '@/lib/certificates';
import { resortMapPath } from '@/lib/home-map-copy';
import type { Locale } from '@/lib/locales';
import { secondaryText } from '@/lib/secondary-text';
import { contactsPath, navigation, site } from '@/lib/site';
import { shellText } from '@/lib/site-shell-copy';
import { validMailbox, validPhone, validUrl } from './links';

export const contactFields = {
  phone: ['Основной телефон комплекса и лобби-бара', site.phone, 'phone'],
  hotelPhone: ['Отель, бронирование и спа', site.hotelPhone, 'phone'],
  eventPhone: ['Заявки на мероприятия', site.eventPhone, 'phone'],
  bathPhone: ['Банный комплекс', site.bathPhone, 'phone'],
  buffetPhone: ['Буфет и доставка в номер', '+7 (4012) 66-30-03', 'phone'],
  email: ['Электронная почта отеля', site.email, 'email'],
  complexEmail: ['Электронная почта комплекса и черновиков писем', site.complexEmail, 'email'],
  registration: ['Номер реестровой записи гостиницы', site.registration, 'registration'],
  mapUrl: ['Маршрут на карте', site.mapUrl, 'external'],
  vk: ['ВКонтакте', site.vk, 'external'],
  max: ['MAX', site.max, 'external'],
  bathWebsite: ['Сайт банного комплекса', navigation[1].href, 'external'],
  steamUrl: ['Парная', navigation[1].href + 'about', 'external'],
  privateBathsUrl: ['Номерные бани', navigation[1].href + 'nomernye-bani', 'external'],
  hotelUrl: ['Отель', navigation[0].href, 'link'],
  eventsUrl: ['Банкетный комплекс', navigation[2].href, 'link'],
  beachUrl: ['Летний пляж', navigation[3].href, 'link'],
  resortMapUrl: ['Карта комплекса', resortMapPath, 'link'],
  certificatesUrl: ['Подарочные сертификаты', certificatePath, 'link'],
  offersUrl: ['Спецпредложения', '/akczii/', 'link'],
  faqUrl: ['Частые вопросы', '/faq/', 'link'],
  helpUrl: ['Информация для гостей', '/help/', 'link'],
  contactsUrl: ['Контакты', contactsPath, 'link'],
  legalUrl: ['Правовая информация', '/pravovaya-informacziya/', 'link'],
  bookingUrl: ['Бронирование в подвале сайта', '/booking/', 'link'],
} as const;

type ContactKey = keyof typeof contactFields;
type ContactType = (typeof contactFields)[ContactKey][2];

export function phoneHref(value: string) {
  const digits = value.replace(/\D/g, '');
  const number = !value.startsWith('+') && /^8\d{10}$/.test(digits) ? '7' + digits.slice(1) : digits;
  return 'tel:+' + number;
}

export function validateContact(type: ContactType, value: unknown): true | string {
  if (value == null || value === '') return true; // Older menu versions omit these fields.
  if (typeof value !== 'string' || value.length > 2048) return 'Проверьте значение.';
  const text = value.trim();
  switch (type) {
    case 'phone':
      return validPhone(text)
        || 'Укажите номер с кодом страны, например +7 (4012) 99-15-99.';
    case 'email':
      return validMailbox(text)
        || 'Укажите один адрес почты, например hotel@example.ru.';
    case 'registration':
      return /^[\p{L}\d][\p{L}\d /-]{0,63}$/u.test(text) || 'Проверьте номер реестровой записи.';
    case 'external':
      return validUrl(text, false) || 'Укажите полный адрес https:// без логина и пароля.';
    case 'link':
      return validUrl(text, true) || 'Укажите путь от корня сайта, например /hotel/, или полный адрес https://.';
  }
}

export function addressDefaults(locale: Locale) {
  const t = secondaryText(locale);
  return { city: t('Калининград'), street: t(site.street) };
}

function formattedAddress(locale: Locale, city: string, street: string) {
  if (locale === 'ru') return city + ', ' + street;
  if (locale === 'zh') return city + '，' + street;
  return street + ', ' + city;
}

export function menuContacts(doc: Record<string, unknown> | undefined, locale: Locale) {
  const values = {} as Record<ContactKey, string>;
  for (const key of Object.keys(contactFields) as ContactKey[]) {
    const [, fallback, type] = contactFields[key];
    const input = doc?.[key];
    values[key] = typeof input === 'string' && input.trim() && validateContact(type, input) === true ? input.trim() : fallback;
  }
  // Follow the bathhouse domain change unless an editor set an individual deep link.
  const base = new URL(values.bathWebsite);
  if (!base.pathname.endsWith('/')) base.pathname += '/';
  if (values.steamUrl === contactFields.steamUrl[1]) values.steamUrl = new URL('about', base).href;
  if (values.privateBathsUrl === contactFields.privateBathsUrl[1]) values.privateBathsUrl = new URL('nomernye-bani', base).href;

  const localized = doc?.[locale] as Record<string, unknown> | undefined;
  const field = (key: string) => typeof localized?.[key] === 'string' ? localized[key].trim() : '';
  const defaults = addressDefaults(locale);
  const city = field('city') || defaults.city;
  const street = field('street') || defaults.street;
  const address = formattedAddress(locale, city, street);
  const caption = field('address');
  return {
    ...values, city, street, address,
    footerAddress: caption && caption !== shellText[locale].address ? caption : address,
    phoneHref: phoneHref(values.phone),
    hotelPhoneHref: phoneHref(values.hotelPhone),
    eventPhoneHref: phoneHref(values.eventPhone),
    bathPhoneHref: phoneHref(values.bathPhone),
    buffetPhoneHref: phoneHref(values.buffetPhone),
    navigation: [values.hotelUrl, values.bathWebsite, values.eventsUrl, values.beachUrl],
  };
}

export type SiteContacts = ReturnType<typeof menuContacts>;

// Old FAQ and help blocks keep complete sentences. Update known contact details in place
// without writing to the editor's saved text or overwriting other phone numbers.
export function contactText(text: string, contacts: SiteContacts, locale: Locale) {
  const keys = ['phone', 'hotelPhone', 'eventPhone', 'bathPhone', 'buffetPhone', 'email', 'complexEmail'] as const;
  const replacements = new Map<string, string>(keys.map(key => [contactFields[key][1], contacts[key]]));
  const updated = text.replace(contactPattern, match => replacements.get(match) ?? match);
  if (contacts.address === shellText[locale].address) return updated;
  const from = {
    ru: 'в Калининграде, на Ялтинской улице, 20А',
    en: '20A Yaltinskaya Street, Kaliningrad',
    de: 'in Kaliningrad, Jaltinskaja-Straße 20A',
    zh: '加里宁格勒雅尔塔街 20A 号',
  };
  const to = { ru: 'по адресу ' + contacts.address, en: contacts.address, de: 'in ' + contacts.address, zh: contacts.address };
  return updated.replace(from[locale], () => to[locale]);
}

const contactPattern = /(\+?\d[\d ()-]{5,29}\d|[\w.+-]{1,64}@[\w-]+(?:\.[\w-]+)+)/g;
export function contactParts(text: string) {
  return text.split(contactPattern).map((part, i) => {
    let href: string | undefined;
    if (i % 2) {
      if (validateContact('phone', part) === true) href = phoneHref(part);
      else if (validateContact('email', part) === true) href = 'mailto:' + part;
    }
    return { part, href };
  });
}
