import type { Locale } from '@/lib/locales';

type HotelServicesCopy = {
  wellness: string;
  photoAlt: Record<'beach' | 'summer-cafe' | 'spa' | 'bath', string>;
  beach: readonly [title: string, description: string];
  cafe: readonly [title: string, description: string];
  bath: readonly [title: string, description: string];
  spa: {
    title: string;
    description: string;
    features: readonly [string, string, string];
    massage: string;
    booking: string;
  };
};

export const hotelServicesCopy: Record<Locale, HotelServicesCopy> = {
  ru: {
    wellness: 'Оздоровление и досуг',
    photoAlt: { beach: 'Открытый бассейн отеля с шезлонгами и зонтами', 'summer-cafe': 'Столики летнего кафе на крытой террасе', spa: 'Хаммам отеля с мозаичными скамьями', bath: 'Парная Суворовской бани со светлыми скамьями' },
    beach: ['Пляж на территории отеля', 'В летний сезон для гостей отеля доступен собственный пляж с подогреваемым бассейном и комфортными шезлонгами. Посещение пляжа входит в стоимость проживания.'],
    cafe: ['Летнее кафе', 'В летний сезон на территории комплекса работает летнее кафе, где гости могут отдохнуть и провести время в приятной атмосфере.'],
    bath: ['Суворовская баня', 'Банный комплекс с русской парной на территории RiverSide. Программы парения и условия посещения есть на сайте бани.'],
    spa: {
      title: 'SPA-зона',
      description: 'SPA-зона работает ежедневно с 16:00 до 21:00 и доступна гостям отеля за дополнительную плату — 400\u00A0₽/час с человека.',
      features: ['Хаммам', 'Финская сауна', 'Зона отдыха'],
      massage: 'Также вы можете дополнить отдых массажем. Услуги массажа предоставляются за дополнительную плату.',
      booking: 'Подробности и запись уточняйте у администратора.',
    },
  },
  en: {
    wellness: 'Wellness and leisure',
    photoAlt: { beach: 'Hotel outdoor pool with sun loungers and umbrellas', 'summer-cafe': 'Summer café tables on a covered terrace', spa: 'Hotel hammam with mosaic benches', bath: 'Suvorov Bathhouse steam room with light benches' },
    beach: ['Beach on the hotel grounds', 'In summer, hotel guests can enjoy a private beach with a heated pool and comfortable sun loungers. Beach admission is included in your stay.'],
    cafe: ['Summer café', 'In summer, guests can relax and unwind at the resort’s seasonal café.'],
    bath: ['Suvorov Bathhouse', 'A traditional Russian steam bath on the RiverSide grounds. See the bathhouse website for programmes and admission details.'],
    spa: {
      title: 'Spa area',
      description: 'The spa is open to hotel guests daily from 16:00 to 21:00 at a cost of 400\u00A0RUB per person per hour.',
      features: ['Hammam', 'Finnish sauna', 'Relaxation area'],
      massage: 'You can also book a massage for an additional charge.',
      booking: 'Please ask at reception for details and bookings.',
    },
  },
  de: {
    wellness: 'Wellness und Freizeit',
    photoAlt: { beach: 'Außenpool des Hotels mit Liegen und Sonnenschirmen', 'summer-cafe': 'Tische des Sommercafés auf einer überdachten Terrasse', spa: 'Hamam des Hotels mit Mosaikbänken', bath: 'Dampfbad des Suworow-Badehauses mit hellen Bänken' },
    beach: ['Strand auf dem Hotelgelände', 'Im Sommer steht Hotelgästen ein hoteleigener Strand mit beheiztem Pool und bequemen Liegen zur Verfügung. Der Strandzugang ist im Übernachtungspreis enthalten.'],
    cafe: ['Sommercafé', 'Im Sommer lädt das Café auf dem Gelände zum Entspannen und Verweilen in angenehmer Atmosphäre ein.'],
    bath: ['Suworow-Badehaus', 'Traditionelles russisches Dampfbad auf dem RiverSide-Gelände. Programme und Besuchsbedingungen finden Sie auf der Website des Badehauses.'],
    spa: {
      title: 'Spa-Bereich',
      description: 'Der Spa-Bereich ist täglich von 16:00 bis 21:00 Uhr geöffnet und steht Hotelgästen für 400\u00A0RUB pro Person und Stunde zur Verfügung.',
      features: ['Hamam', 'Finnische Sauna', 'Ruhebereich'],
      massage: 'Massagen können gegen Aufpreis gebucht werden.',
      booking: 'Für weitere Informationen und Buchungen wenden Sie sich bitte an die Rezeption.',
    },
  },
  zh: {
    wellness: '康养与休闲',
    photoAlt: { beach: '配有躺椅和遮阳伞的酒店室外泳池', 'summer-cafe': '有顶露台上的夏季咖啡馆餐桌', spa: '设有马赛克长椅的酒店土耳其浴室', bath: '设有浅色长椅的苏沃洛夫浴场蒸汽浴室' },
    beach: ['酒店园区内的沙滩', '夏季，住客可以前往酒店专属沙滩，享用恒温泳池和舒适的躺椅。沙滩入场已包含在住宿费用中。'],
    cafe: ['夏季咖啡馆', '夏季，度假区内的咖啡馆对客人开放，方便您在舒适的环境中休息放松。'],
    bath: ['苏沃洛夫浴场', 'RiverSide 园区内的传统俄式蒸汽浴场。体验项目和入场须知请见浴场官网。'],
    spa: {
      title: '水疗区',
      description: '水疗区每天 16:00–21:00 开放，住客使用费用为每人每小时 400 卢布。',
      features: ['土耳其浴室', '芬兰桑拿', '休息区'],
      massage: '按摩服务需另付费。',
      booking: '如需了解详情或预约，请咨询酒店前台。',
    },
  },
};
