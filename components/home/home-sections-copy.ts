export const photoAlt = {
  ru: { hotel: 'Номер RiverSide с двумя кроватями и панорамным окном', bath: 'Парная Суворовской бани', events: 'Сервированные столы в стеклянной беседке RiverSide', beach: 'Открытый бассейн и шезлонги на пляже RiverSide' },
  en: { hotel: 'RiverSide guest room with two beds and a picture window', bath: 'Steam room at Suvorov Bathhouse', events: 'Tables set for a banquet in the RiverSide glass pavilion', beach: 'Outdoor pool and sun loungers at RiverSide beach' },
  de: { hotel: 'RiverSide-Zimmer mit zwei Betten und Panoramafenster', bath: 'Dampfbad im Suworow-Badehaus', events: 'Gedeckte Tische im Glaspavillon des RiverSide', beach: 'Außenpool und Sonnenliegen am RiverSide-Strand' },
  zh: { hotel: 'RiverSide 酒店配有两张床和全景窗的客房', bath: '苏沃洛夫浴场的蒸汽浴室', events: 'RiverSide 玻璃亭中布置好的宴会餐桌', beach: 'RiverSide 夏季海滩的室外泳池和躺椅' },
};

export const text = {
  ru: {
    title: 'Чем заняться в RiverSide?',
    beachPrice: (price: string) => `Дневной сеанс от ${price} за гостя`,
    hotel: ['Отель', 'Восемь категорий номеров на берегу Преголи, от стандарта до семейного люкса.', 'Посмотреть отель'],
    bath: ['Суворовская баня', 'После парной можно отдохнуть в лаунже или пообедать в банном буфете.', 'О банном комплексе'],
    events: ['Банкеты и мероприятия', 'Для праздника у воды есть банкетный зал, стеклянная беседка и открытая веранда.', 'Посмотреть площадки'],
    beach: ['Летний пляж', 'Открытый бассейн с подогревом и шезлонги на берегу реки.', 'О летнем пляже'],
    tags: { rooms: 'Номера', spa: 'SPA-зона', steam: 'Парная', privateBaths: 'Номерные бани', weddings: 'Свадьбы', anniversaries: 'Юбилеи', pool: 'Бассейн', cafe: 'Летнее кафе' },
  },
  en: {
    title: 'What can you do at RiverSide?',
    beachPrice: (price: string) => `Day session from ${price} per guest`,
    hotel: ['Hotel', 'Eight room categories on the banks of the Pregolya, from standard rooms to family suites.', 'Explore the hotel'],
    bath: ['Suvorov Bathhouse', 'After the steam room, unwind in the lounge or stop for lunch at the bathhouse buffet.', 'Explore the bathhouse'],
    events: ['Banquets and events', 'Celebrate by the water in the banquet hall, glass pavilion or on the open veranda.', 'Explore the venues'],
    beach: ['Summer beach', 'A heated outdoor pool and sun loungers by the river.', 'Explore the beach'],
    tags: { rooms: 'Rooms', spa: 'Spa', steam: 'Steam room', privateBaths: 'Private bathhouses', weddings: 'Weddings', anniversaries: 'Anniversaries', pool: 'Pool', cafe: 'Summer café' },
  },
  de: {
    title: 'Was kann man im RiverSide unternehmen?',
    beachPrice: (price: string) => `Tageseintritt ab ${price} pro Gast`,
    hotel: ['Hotel', 'Acht Zimmerkategorien am Pregel, vom Standardzimmer bis zur Familiensuite.', 'Hotel ansehen'],
    bath: ['Suworow-Badehaus', 'Entspannen Sie nach dem Dampfbad im Ruheraum oder essen Sie am Buffet zu Mittag.', 'Zum Badehaus'],
    events: ['Bankette und Veranstaltungen', 'Feiern Sie am Wasser im Bankettsaal, im Glaspavillon oder auf der offenen Veranda.', 'Räume ansehen'],
    beach: ['Sommerstrand', 'Ein beheizter Außenpool und Sonnenliegen am Flussufer.', 'Zum Sommerstrand'],
    tags: { rooms: 'Zimmer', spa: 'Spa', steam: 'Dampfbad', privateBaths: 'Private Badehäuser', weddings: 'Hochzeiten', anniversaries: 'Jubiläen', pool: 'Pool', cafe: 'Sommercafé' },
  },
  zh: {
    title: '在 RiverSide 可以做些什么？',
    beachPrice: (price: string) => `日间场次每位 ${price} 起`,
    hotel: ['酒店', '在普列戈利亚河畔留宿。酒店提供八种房型，从标准间到家庭套房均可选择。', '了解酒店'],
    bath: ['苏沃洛夫浴场', '体验蒸汽浴后，可以在休息区小憩，或到浴场餐厅享用午餐。', '了解浴场'],
    events: ['宴会与活动', '在水畔相聚。您可以选择宴会厅、玻璃亭或露天廊台。', '查看场地'],
    beach: ['夏日海滩', '在室外恒温泳池畅游，再到水边的躺椅上享受悠闲夏日。', '了解海滩'],
    tags: { rooms: '客房', spa: '水疗区', steam: '蒸汽浴', privateBaths: '私人浴室', weddings: '婚礼', anniversaries: '周年庆典', pool: '泳池', cafe: '夏季咖啡馆' },
  },
} as const;
