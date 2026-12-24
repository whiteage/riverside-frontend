import { enquiryExtras, quoteSeating, quoteVenues } from '@/lib/event-quote';
import type { Locale } from '@/lib/locales';

type QuoteCopy = {
  title: string;
  intro: string;
  details: string;
  contacts: string;
  venue: string;
  guests: string;
  seating: string;
  date: string;
  extras: string;
  unspecified: string;
  summary: string;
  overCapacity: string;
  submit: string;
  compose: string;
  composed: string;
  invalid: string;
  venues: Record<(typeof quoteVenues)[number], string>;
  layouts: Record<(typeof quoteSeating)[number], string>;
  services: Record<(typeof enquiryExtras)[number], string>;
};

export const eventQuoteCopy: Record<Locale, QuoteCopy> = {
  ru: {
    title: 'Заявка на мероприятие',
    details: 'Детали мероприятия', contacts: 'Ваши контакты',
    intro: 'Менеджер проверит свободные даты и обсудит с вами меню, рассадку и стоимость.',
    venue: 'Площадка', guests: 'Количество гостей', seating: 'Рассадка', date: 'Желаемая дата',
    extras: 'Дополнительные услуги', unspecified: 'Пока не выбрано', summary: 'Ваше мероприятие',
    overCapacity: 'Для такого количества гостей менеджер подберёт другую площадку или рассадку.',
    submit: 'Отправить заявку',
    compose: 'Подготовить письмо с заявкой', composed: 'Открыли черновик письма. Отправьте его из почтового приложения.',
    invalid: 'Проверьте параметры мероприятия, имя, телефон и оба согласия.',
    venues: { hall: 'Банкетный зал', pavilion: 'Стеклянная беседка у реки', terrace: 'Открытая веранда' },
    layouts: { theatre: 'Театр', classroom: 'Класс', round: 'Круглый стол', buffet: 'Фуршет' },
    services: {
      ceremony: 'Выездная регистрация', 'private-beach': 'Аренда приватного пляжа',
      'bridal-preparation': 'Номер для сборов молодожёнов', pier: 'Прибытие по воде',
      planning: 'Помощь в организации', parking: 'Парковка для гостей',
    },
  },
  en: {
    title: 'Event enquiry',
    details: 'Event details', contacts: 'Contact details',
    intro: 'Our coordinator will check available dates and discuss the menu, seating and prices with you.',
    venue: 'Venue', guests: 'Number of guests', seating: 'Seating', date: 'Preferred date',
    extras: 'Additional services', unspecified: 'Undecided', summary: 'Your event',
    overCapacity: 'For a group of this size, our events coordinator can suggest another venue or seating arrangement.',
    submit: 'Request a quote',
    compose: 'Draft an enquiry email', composed: 'An email draft is open. Send it from your email app.',
    invalid: 'Check the event details, your name and phone number, and both consent boxes.',
    venues: { hall: 'Banquet hall', pavilion: 'Riverside glass pavilion', terrace: 'Open-air veranda' },
    layouts: { theatre: 'Theatre', classroom: 'Classroom', round: 'Round table', buffet: 'Standing reception' },
    services: {
      ceremony: 'On-site wedding ceremony', 'private-beach': 'Private beach hire',
      'bridal-preparation': 'Room for wedding preparations', pier: 'Arrival by boat',
      planning: 'Event planning assistance', parking: 'Guest parking',
    },
  },
  de: {
    title: 'Veranstaltung anfragen',
    details: 'Veranstaltungsdetails', contacts: 'Ihre Kontaktdaten',
    intro: 'Unser Team prüft die verfügbaren Termine und bespricht mit Ihnen Menü, Bestuhlung und Preise.',
    venue: 'Veranstaltungsort', guests: 'Anzahl der Gäste', seating: 'Bestuhlung', date: 'Wunschtermin',
    extras: 'Zusatzleistungen', unspecified: 'Noch offen', summary: 'Ihre Veranstaltung',
    overCapacity: 'Für eine Gruppe dieser Größe kann unser Team einen anderen Ort oder eine andere Bestuhlung vorschlagen.',
    submit: 'Angebot anfragen',
    compose: 'Anfrage per E-Mail vorbereiten', composed: 'Ein E-Mail-Entwurf wurde geöffnet. Senden Sie ihn aus Ihrer E-Mail-App.',
    invalid: 'Prüfen Sie die Veranstaltungsdaten, Ihren Namen, Ihre Telefonnummer und beide Einwilligungen.',
    venues: { hall: 'Bankettsaal', pavilion: 'Glaspavillon am Fluss', terrace: 'Offene Veranda' },
    layouts: { theatre: 'Theaterbestuhlung', classroom: 'Parlamentarisch', round: 'Runder Tisch', buffet: 'Stehempfang' },
    services: {
      ceremony: 'Trauung vor Ort', 'private-beach': 'Privatstrand mieten',
      'bridal-preparation': 'Zimmer für Hochzeitsvorbereitungen', pier: 'Ankunft per Boot',
      planning: 'Unterstützung bei der Planung', parking: 'Gästeparkplätze',
    },
  },
  zh: {
    title: '活动咨询',
    details: '活动详情', contacts: '联系方式',
    intro: '我们的活动经理将核实可用日期，与您商讨菜单、座位安排和费用。',
    venue: '活动场地', guests: '宾客人数', seating: '座位布局', date: '意向日期',
    extras: '附加服务', unspecified: '尚未决定', summary: '活动概览',
    overCapacity: '如宾客人数较多，宴会经理可以为您推荐其他场地或座位布局。',
    submit: '索取报价',
    compose: '撰写咨询邮件', composed: '已打开邮件草稿，请在邮件应用中发送。',
    invalid: '请检查活动信息、姓名、电话号码和两项同意选项。',
    venues: { hall: '宴会厅', pavilion: '河畔玻璃亭', terrace: '露天廊台' },
    layouts: { theatre: '剧院式', classroom: '教室式', round: '圆桌式', buffet: '站立式酒会' },
    services: {
      ceremony: '现场婚礼仪式', 'private-beach': '私人沙滩租用',
      'bridal-preparation': '婚礼准备客房', pier: '乘船抵达',
      planning: '活动策划协助', parking: '宾客停车',
    },
  },
};
