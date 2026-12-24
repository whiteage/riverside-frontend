import type { Locale } from './locales';

type HomeCopy = {
  title: string;
  description: string;
  slogan: string;
  sloganLine: string;
  heroDescription: string;
  heroImageAlt: string;
  introLabel: string;
  introHeading: string;
  introHeadingLine: string;
  intro: readonly [string, string];
  introFacts: (price: string) => readonly [string, string][];
  allOffers: string;
  details: string;
};

export const homeCopy: Record<Locale, HomeCopy> = {
  ru: {
    title: 'RiverSide в Калининграде — отель и отдых на берегу Преголи',
    description: 'Официальный сайт RiverSide Country Club в Калининграде. Отель на берегу Преголи, банный комплекс, летний бассейн и банкетные залы. Бронируйте номера напрямую.',
    slogan: 'Территория отдыха',
    sloganLine: 'и ярких событий',
    heroDescription: 'Ваш уединённый уголок на берегу реки в 10 минутах от центра Калининграда.',
    heroImageAlt: 'Отель, бассейны и набережная RiverSide на берегу Преголи с высоты',
    introLabel: 'Об отеле RiverSide',
    introHeading: 'Загородная тишина',
    introHeadingLine: 'и городской комфорт',
    intro: [
      'Отель RiverSide стоит на берегу Преголи. Здесь можно начать утро с прогулки по набережной, а после завтрака отправиться на остров Канта и в Рыбную деревню.',
      'Летом у реки открыты пляж и бассейн с подогревом. В прохладный день загляните в Суворовскую баню или проведите вечер в хаммаме и финской сауне отеля.',
    ],
    introFacts: (price) => [
      ['57 номеров', '8 категорий — от стандарта до семейного люкса'],
      [price, 'За ночь для двоих. Цена зависит от дат'],
      ['−20%', 'На посещение Суворовской бани для гостей отеля'],
      ['10 минут', 'На машине до центра Калининграда'],
    ],
    allOffers: 'Все предложения',
    details: 'Подробнее',
  },
  en: {
    title: 'RiverSide Country Club | Hotel on the Pregolya, Kaliningrad',
    description: 'RiverSide Country Club in Kaliningrad. A riverside hotel, bathhouses, a summer beach with a pool, and event venues. Book your stay directly.',
    slogan: 'A place to unwind',
    sloganLine: 'and celebrate',
    heroDescription: 'Your quiet spot by the river, ten minutes from central Kaliningrad.',
    heroImageAlt: 'Aerial view of RiverSide hotel, pools and promenade by the Pregolya River',
    introLabel: 'About RiverSide Hotel',
    introHeading: 'Country calm',
    introHeadingLine: 'with city comforts',
    intro: [
      'RiverSide Hotel sits on the banks of the Pregolya. Start the day with a stroll along the river, then head to Kant Island and the Fishing Village after breakfast.',
      'In summer, spend the day at the riverside beach and heated outdoor pool. On cooler days, visit Suvorov Bathhouse or unwind in the hotel’s hammam and Finnish sauna.',
    ],
    introFacts: (price) => [
      ['57 rooms', 'Eight categories, from standard rooms to a family suite'],
      [price, 'Per night for two. Rates vary by date'],
      ['20% off', 'For hotel guests at Suvorov Bathhouse'],
      ['10 minutes', 'By car to central Kaliningrad'],
    ],
    allOffers: 'All offers',
    details: 'Learn more',
  },
  de: {
    title: 'RiverSide Country Club | Hotel am Pregel in Kaliningrad',
    description: 'RiverSide Country Club in Kaliningrad. Hotel am Flussufer, Badehäuser, Sommerstrand mit Pool und Veranstaltungsräume. Zimmer direkt buchen.',
    slogan: 'Zeit zum Entspannen',
    sloganLine: 'und Feiern',
    heroDescription: 'Ihr Ruheort am Flussufer, zehn Minuten vom Zentrum Kaliningrads entfernt.',
    heroImageAlt: 'Luftaufnahme von Hotel, Pools und Uferpromenade des RiverSide am Pregel',
    introLabel: 'Über das Hotel RiverSide',
    introHeading: 'Ländliche Ruhe',
    introHeadingLine: 'und urbaner Komfort',
    intro: [
      'Das Hotel RiverSide liegt direkt am Pregel. Beginnen Sie den Tag mit einem Spaziergang an der Uferpromenade und erkunden Sie nach dem Frühstück die Kant-Insel und das Fischerdorf.',
      'Im Sommer laden der Strand und der beheizte Außenpool zum Baden ein. An kühleren Tagen können Sie im Suworow-Badehaus oder im Hamam und in der finnischen Sauna des Hotels entspannen.',
    ],
    introFacts: (price) => [
      ['57 Zimmer', '8 Kategorien vom Standard bis zur Familiensuite'],
      [price, 'Pro Nacht für zwei, je nach Reisedatum'],
      ['20 % Rabatt', 'Für Hotelgäste im Suworow-Badehaus'],
      ['10 Minuten', 'Mit dem Auto ins Zentrum von Kaliningrad'],
    ],
    allOffers: 'Alle Angebote',
    details: 'Mehr erfahren',
  },
  zh: {
    title: 'RiverSide 乡村俱乐部 | 加里宁格勒普列戈利亚河畔酒店',
    description: '加里宁格勒 RiverSide 乡村俱乐部设有河畔酒店、浴场、带泳池的夏季沙滩和活动场地。可直接预订客房。',
    slogan: '河畔休闲',
    sloganLine: '欢聚好时光',
    heroDescription: '距离加里宁格勒市中心十分钟，在河畔享受一刻宁静。',
    heroImageAlt: '普列戈利亚河畔的 RiverSide 酒店、泳池与步道鸟瞰图',
    introLabel: '关于 RiverSide 酒店',
    introHeading: '静享河畔时光',
    introHeadingLine: '尽享都市便利',
    intro: [
      'RiverSide 酒店坐落在普列戈利亚河畔。清晨，您可以沿着河滨步道散步，早餐后再前往康德岛和渔村游览。',
      '夏季，河畔沙滩和室外恒温泳池向宾客开放。天气微凉时，不妨前往苏沃洛夫浴场，或在酒店的土耳其浴室和芬兰桑拿房放松身心。',
    ],
    introFacts: (price) => [
      ['57 间客房', '从标准间到家庭套房，共八种房型'],
      [price, '双人每晚房价，实际价格取决于入住日期'],
      ['八折优惠', '酒店住客前往苏沃洛夫浴场可享优惠'],
      ['10 分钟', '驾车前往加里宁格勒市中心'],
    ],
    allOffers: '查看所有优惠',
    details: '了解详情',
  },
};
