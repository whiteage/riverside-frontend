export const contactsPath = '/contacts/';
export const contactFormPath = `${contactsPath}#contact-message-title`;
const configuredCounter = Number(process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID);
export const analyticsCounter = Number.isSafeInteger(configuredCounter) && configuredCounter > 0 ? configuredCounter : null;

const street = 'Ялтинская улица, 20А';

export const site = {
  name: 'RiverSide',
  fullName: 'RiverSide Country Club',
  street,
  url: new URL(process.env.NEXT_PUBLIC_SITE_ORIGIN || 'https://riverside-relax.ru').origin,
  address: `Калининград, ${street}`,
  phone: '+7 (4012) 99-15-99',
  phoneHref: 'tel:+74012991599',
  hotelPhone: '+7 (4012) 66-30-20',
  hotelPhoneHref: 'tel:+74012663020',
  eventPhone: '+7 905 241-75-04',
  eventPhoneHref: 'tel:+79052417504',
  bathPhone: '+7 (4012) 75-55-55',
  bathPhoneHref: 'tel:+74012755555',
  email: 'riversidehotel@mail.ru',
  complexEmail: 'rest@riverside-relax.ru',
  registration: 'С392026022945',
  logo: '/logo.svg',
  image: '/riverside/wp-content/uploads/2023/06/dji_0053-scaled.webp',
  mapUrl: 'https://yandex.ru/maps/org/1265250897/',
  vk: 'https://vk.com/riversidecountryclub',
  max: 'https://max.ru/u/f9LHodD0cOJyarf4VutqfVdFqGYPRLjD1cxY7NUJ_IomH0pTU_FzlwFlZAs',
} as const;

export const navigation = [
  { label: 'Отель', href: '/hotel/' },
  { label: 'Банный комплекс', href: 'https://suvorovskaya-banya.ru/' },
  { label: 'Банкетный комплекс', href: '/events/' },
  { label: 'Летний пляж', href: '/river-beach/' },
];
