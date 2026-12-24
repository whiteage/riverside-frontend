import type { ContentPage } from './content-pages';
import { pathWithoutLocale, type Locale } from './locales';

type Snippet = readonly [title: string, description: string];

// Keep navigation labels short while describing each destination in search.
const snippets: Record<string, Record<Locale, Snippet>> = {
  '/events/': {
    ru: ['Банкетный зал для свадьбы и мероприятий в Калининграде', 'Зал, стеклянная беседка и веранда RiverSide у Преголи. Сравните площадки, рассчитайте бюджет свадьбы, корпоратива или конференции и оставьте заявку.'],
    en: ['Wedding and event venues in Kaliningrad', 'Compare the RiverSide banquet hall, glass pavilion and open veranda by the Pregolya. Estimate the cost of a wedding, party or conference and send an enquiry.'],
    de: ['Hochzeits- und Veranstaltungsräume in Kaliningrad', 'Bankettsaal, Glaspavillon und Veranda am Pregel vergleichen. Berechnen Sie Ihr Budget für Hochzeit, Firmenfeier oder Tagung im RiverSide.'],
    zh: ['加里宁格勒婚礼、宴会与会议场地', '比较 RiverSide 河畔宴会厅、玻璃亭和露天廊台，按宾客人数估算婚礼、公司活动或会议费用，咨询可用日期。'],
  },
  '/river-beach/': {
    ru: ['Открытый бассейн с подогревом и пляж в Калининграде', 'Летний пляж RiverSide на берегу Преголи. Цены на дневные и вечерние сеансы, бронирование шезлонгов, условия для гостей отеля и правила посещения бассейна.'],
    en: ['Heated outdoor pool and summer beach in Kaliningrad', 'Plan a summer visit to the RiverSide beach. Check daytime and evening pool sessions, prices, sun lounger reservations and admission rules for hotel guests.'],
    de: ['Beheizter Außenpool und Sommerstrand in Kaliningrad', 'Sommertage am Pregel im RiverSide. Eintrittspreise, Badezeiten am Tag und am Abend, Reservierung von Sonnenliegen und Informationen für Hotelgäste.'],
    zh: ['加里宁格勒室外恒温泳池与夏季海滩', '查看 RiverSide 夏季海滩的日间及夜间泳池开放时段、票价、躺椅预订方式、酒店住客权益和入场须知。'],
  },
  '/gallery/': {
    ru: ['Фото номеров и СПА отеля RiverSide в Калининграде', 'Как выглядят восемь категорий номеров RiverSide, хаммам и финская сауна. Откройте снимки крупнее или посмотрите галереи пляжа и банкетных залов.'],
    en: ['RiverSide Hotel photos | Rooms and spa in Kaliningrad', 'Explore all eight room categories, the hammam and Finnish sauna in the RiverSide photo gallery. See the pool, summer beach and event venues.'],
    de: ['Bilder vom Hotel RiverSide | Zimmer und Spa in Kaliningrad', 'Entdecken Sie alle acht Zimmerkategorien, das Hamam und die finnische Sauna im RiverSide. Weitere Fotos zeigen den Strand und die Festräume.'],
    zh: ['加里宁格勒 RiverSide 酒店客房与水疗区相册', '浏览八种房型、土耳其浴室和芬兰桑拿房的实景照片，放大查看细节，还可查看夏季海滩、泳池和宴会场地相册。'],
  },
  '/faq/': {
    ru: ['Вопросы об отдыхе в отеле RiverSide в Калининграде', 'Ответы для гостей RiverSide. Как забронировать номер, где оставить машину и багаж, когда подают завтрак и как попасть в бассейн или баню.'],
    en: ['Staying at RiverSide Hotel in Kaliningrad | FAQs', 'Plan your stay at RiverSide. Find out about reservations, parking, breakfast, luggage storage, family rooms, beach access and bathhouse visits.'],
    de: ['Fragen zum Aufenthalt im Hotel RiverSide in Kaliningrad', 'Tipps zur Zimmerbuchung, zum Frühstück und zur Anreise. Hier finden Sie auch Informationen zu Parkplätzen, Gepäckaufbewahrung, Strand und Badehaus.'],
    zh: ['加里宁格勒 RiverSide 酒店入住常见问题', '了解客房预订、免费停车、早餐时间、行李寄存及家庭房安排，查看夏季海滩、泳池和浴场的使用须知。'],
  },
  '/help/': {
    ru: ['Памятка гостя RiverSide — бронирование и правила', 'Как забронировать шезлонг, уточнить стоимость посещения пляжа и найти правила бассейна. Ссылки на документы отеля RiverSide в Калининграде.'],
    en: ['RiverSide guest guide | Beach reservations and rules', 'Find out how to reserve a sun lounger, confirm beach prices and check the pool rules. Read the hotel policies and documents for RiverSide in Kaliningrad.'],
    de: ['Gästeinformationen zu Strand und Hotel RiverSide', 'Hinweise zur Reservierung von Sonnenliegen und zu den Eintrittspreisen. Hier finden Sie die Poolregeln und die Unterlagen zum Hotel RiverSide.'],
    zh: ['RiverSide 住客指南 | 海滩预订与入场须知', '了解如何预订躺椅、确认海滩票价，查看泳池使用规定及加里宁格勒 RiverSide 酒店相关文件。'],
  },
  '/help/kak-oformit-zakaz/': {
    ru: ['Как забронировать шезлонг на пляже RiverSide', 'Посмотрите, как выбрать место на демосхеме пляжа. Чтобы забронировать шезлонг на нужную дату, позвоните администратору RiverSide.'],
    en: ['How to reserve a sun lounger at RiverSide beach', 'Try selecting a lounger on the demo beach map. To reserve a place for your visit, call the RiverSide beach reception directly.'],
    de: ['Sonnenliege am Strand von RiverSide reservieren', 'Testen Sie die Platzauswahl im Demo-Liegenplan. Für eine verbindliche Reservierung zum gewünschten Datum rufen Sie das Strandteam von RiverSide an.'],
    zh: ['如何预订 RiverSide 海滩躺椅', '在演示地图上体验选择躺椅的过程。如需办理实际预订，请致电 RiverSide 海滩服务台确认日期和位置。'],
  },
  '/help/sposoby-oplaty/': {
    ru: ['Оплата посещения пляжа RiverSide в Калининграде', 'Уточните стоимость посещения у администратора пляжа RiverSide. На демосхеме можно проверить, как проходит оплата, без списания денег.'],
    en: ['RiverSide beach prices and payment information', 'Contact RiverSide beach reception to confirm admission prices for your date. You can try the payment demo without a charge or an actual reservation.'],
    de: ['Eintritt und Bezahlung am Strand von RiverSide', 'Den aktuellen Eintrittspreis erfahren Sie beim Strandteam von RiverSide. Im Demo-Liegenplan können Sie den Bezahlvorgang ohne Abbuchung testen.'],
    zh: ['RiverSide 海滩票价与付款说明', '请致电 RiverSide 海滩服务台确认到访当天的价格。躺椅分布图提供模拟付款体验，不会扣款。'],
  },
  '/pravovaya-informacziya/': {
    ru: ['Документы отеля RiverSide и правила проживания', 'Правила проживания в отеле RiverSide в Калининграде, договор оферты, выписка из реестра и документы об обработке персональных данных.'],
    en: ['RiverSide Hotel policies and registration documents', 'Read the house rules for RiverSide Hotel in Kaliningrad, the accommodation agreement, the hotel registration extract and the privacy policies in Russian.'],
    de: ['Hotelordnung und Dokumente des RiverSide in Kaliningrad', 'Hier finden Sie die Hausordnung, die Vertragsbedingungen, den Registerauszug und die Datenschutzhinweise des Hotels im russischen Original.'],
    zh: ['RiverSide 酒店入住规定与文件', '查看加里宁格勒 RiverSide 酒店的入住规定、住宿合同、登记信息和个人数据处理政策。文件为俄文原件。'],
  },
  '/contacts/': {
    ru: ['Контакты отеля RiverSide в Калининграде — Ялтинская, 20А', 'Как добраться до RiverSide на Ялтинской улице, 20А. Карта проезда по Калининграду, бесплатная парковка и телефоны отеля, банного и банкетного комплексов.'],
    en: ['RiverSide Hotel Kaliningrad | Contact and directions', 'Find RiverSide on Yaltinskaya Street in Kaliningrad. Get directions, free parking information and direct phone numbers for the hotel, bathhouse and event team.'],
    de: ['Hotel RiverSide in Kaliningrad | Kontakt und Anfahrt', 'So erreichen Sie RiverSide in Kaliningrad. Adresse, Anfahrtskarte, kostenfreie Parkplätze und Telefonnummern für Hotel, Badehaus und Veranstaltungen.'],
    zh: ['加里宁格勒 RiverSide 酒店地址、电话与路线', '查看加里宁格勒 RiverSide 酒店的详细地址、路线地图和免费停车信息，联系酒店、浴场或宴会团队。'],
  },
  '/akczii/': {
    ru: ['Предложения для свадеб и банкетов в Калининграде', 'Сравните предложения RiverSide для торжества на берегу Преголи. Узнайте, что входит в банкетное меню и свадебный пакет с номером для молодожёнов.'],
    en: ['Wedding and banquet packages in Kaliningrad', 'Compare RiverSide wedding and banquet packages. Explore menu options, venue services and accommodation for the newlyweds by the Pregolya.'],
    de: ['Hochzeits- und Bankettangebote in Kaliningrad', 'Vergleichen Sie die Angebote für Feiern im RiverSide am Pregel. Erfahren Sie mehr über Menü, Service und das Zimmer für das Brautpaar.'],
    zh: ['加里宁格勒婚礼与宴会套餐', '对比 RiverSide 河畔婚礼和宴会套餐，了解宴会菜单、场地服务以及新婚夫妇住宿安排。'],
  },
  '/svadebnyj-paket/': {
    ru: ['Свадьба в Калининграде — пакет «Всё включено» в RiverSide', 'Свадебный пакет для торжества от 25 гостей. Банкет в RiverSide, номер для молодожёнов и три часа в СПА. Условия бронирования и связь с менеджером.'],
    en: ['All-inclusive wedding package in Kaliningrad', 'Celebrate with 25 guests or more at RiverSide. The wedding package includes a banquet, a room for the newlyweds and three hours in the spa.'],
    de: ['All-inclusive-Hochzeit in Kaliningrad', 'Hochzeit im RiverSide ab 25 Gästen. Das Angebot umfasst ein Bankett, ein Zimmer für das Brautpaar und drei Stunden im Spa.'],
    zh: ['加里宁格勒一价全包婚礼套餐', 'RiverSide 婚礼套餐适用于至少 25 位宾客，包含宴会、新婚客房和三小时水疗区使用时间。了解预订条件并咨询婚宴经理。'],
  },
  '/speczialnoe-predlozhenie/': {
    ru: ['Банкет в Калининграде — зал, меню и обслуживание', 'Банкетное предложение RiverSide для праздника в Калининграде. Посмотрите условия, узнайте о меню и обслуживании, обсудите дату с банкетным менеджером.'],
    en: ['Banquet package in Kaliningrad | Hall, menu and service', 'Plan a celebration at RiverSide in Kaliningrad. Explore the banquet package including venue, menu and service and contact our event coordinator.'],
    de: ['Bankett in Kaliningrad mit Saal, Menü und Service', 'Feiern im RiverSide in Kaliningrad. Entdecken Sie unser Bankettangebot mit Saal, Menü und Service und fragen Sie Ihren Wunschtermin an.'],
    zh: ['加里宁格勒宴会套餐 | 场地、菜单与服务', '在加里宁格勒 RiverSide 举办庆典，了解包含宴会厅、菜单及服务的宴会套餐，与宴会经理商定日期。'],
  },
};

export function searchCopy(page: ContentPage, locale: Locale): Snippet {
  return snippets[pathWithoutLocale(page.path)]?.[locale] ?? [page.title, page.description];
}
