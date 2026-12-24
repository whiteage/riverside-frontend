import type { Locale } from '@/lib/locales';

const translationIndex = { en: 0, de: 1, zh: 2 } as const;

const copy: Record<string, readonly [english: string, german: string, simplifiedChinese: string]> = {
  'Молодожёны под цветочной аркой в беседке у реки': ['Newlyweds under a floral arch in the riverside pavilion', 'Brautpaar unter einem Blumenbogen im Pavillon am Fluss', '新人在河畔凉亭的花拱门下'],
  'Стол с розовыми цветами и янтарными бокалами у окон с видом на реку': ['Pink flowers and amber glasses on a table overlooking the river', 'Tisch mit rosa Blumen und bernsteinfarbenen Gläsern mit Blick auf den Fluss', '河景窗边的餐桌上摆着粉色鲜花和琥珀色酒杯'],
  'Круглый стол с весенними цветами и голубой сервировкой': ['Round table with spring flowers and pale blue place settings', 'Runder Tisch mit Frühlingsblumen und hellblauen Gedecken', '圆桌上的春花和浅蓝色餐具'],
  'Молодожёны у арки из белых цветов в свете искр': ['Newlyweds by a white flower arch and a shower of sparks', 'Brautpaar am weißen Blumenbogen im Funkenregen', '新人在白色花拱门和绚烂的火花旁'],
  'Гости встречают молодожёнов в банкетном зале': ['Guests welcome the newlyweds in the banquet hall', 'Gäste begrüßen das Brautpaar im Festsaal', '宾客在宴会厅迎接新人'],
  'Настил и шезлонги под зонтами на пляже RiverSide': ['Boardwalk and sun loungers under parasols at RiverSide beach', 'Holzsteg und Liegen unter Sonnenschirmen am RiverSide-Strand', 'RiverSide 海滩的木栈道和遮阳伞下的躺椅'],
  'Бассейн с надувным фламинго и летним напитком у бортика': ['Inflatable flamingo and a summer drink by the pool', 'Aufblasbarer Flamingo und Sommerdrink am Beckenrand', '泳池里的充气火烈鸟和池边的夏日饮品'],
  'Бассейн, корпуса отеля и набережная с высоты': ['Aerial view of the pool, hotel buildings and promenade', 'Luftbild von Pool, Hotelgebäuden und Uferpromenade', '俯瞰泳池、酒店楼群和河滨步道'],
  'Невеста с букетом у окна гостиничного номера': ['Bride with a bouquet by the hotel room window', 'Braut mit Blumenstrauß am Hotelzimmerfenster', '新娘手持花束站在酒店客房窗边'],
  'Невеста в белом халате на кровати в отеле': ['Bride in a white robe sitting on the hotel bed', 'Braut im weißen Morgenmantel auf dem Hotelbett', '身穿白色晨袍的新娘坐在酒店的床上'],
  'Банкетный зал с ёлкой и праздничной сервировкой': ['Banquet hall with a decorated Christmas tree and festive tables', 'Bankettsaal mit Weihnachtsbaum und festlich gedeckten Tischen', '装饰有圣诞树和节日餐桌的宴会厅'],
  'Утро невесты у панорамного окна RiverSide': ['Bridal preparations by the panoramic window at RiverSide', 'Braut am Panoramafenster im RiverSide am Hochzeitsmorgen', '新娘在 RiverSide 全景窗边迎接婚礼的清晨'],
  'Фотогалерея': ['Photo gallery', 'Fotogalerie', '照片集'],
  'Фотографии номеров, СПА-зоны, пляжа и банкетных площадок RiverSide в Калининграде.': [
    'Explore the rooms, spa, beach and event venues at RiverSide in Kaliningrad.',
    'Entdecken Sie die Zimmer, den Spa-Bereich, den Strand und die Veranstaltungsorte im RiverSide in Kaliningrad.',
    '浏览加里宁格勒 RiverSide 的客房、水疗区、海滩和宴会场地照片。',
  ],
  'Номера отеля': ['Hotel rooms', 'Hotelzimmer', '酒店客房'],
  'СПА-зона отеля': ['Hotel spa', 'Spa-Bereich des Hotels', '酒店水疗区'],
  'Шезлонги у круглой купели': ['Sun loungers beside the round plunge pool', 'Liegen neben dem runden Tauchbecken', '圆形泡池旁的躺椅'],
  'Мозаичная парная хаммама': ['Mosaic-tiled hammam steam room', 'Dampfbad im Hamam mit Mosaikfliesen', '铺有马赛克瓷砖的土耳其蒸汽浴室'],
  'Деревянные полки в сауне': ['Wooden benches in the sauna', 'Holzbänke in der Sauna', '桑拿房内的木质长椅'],
  'Площадки для мероприятия': ['Event venues', 'Veranstaltungsorte', '活动场地'],
  'Рассчитать бюджет': ['Estimate your budget', 'Budget berechnen', '计算预算'],
  'Панорамный вид на реку': ['Panoramic river view', 'Panoramablick auf den Fluss', '全景江景'],
  'Вместимость уточнит менеджер': ['Confirm capacity with our coordinator', 'Kapazität auf Anfrage', '容纳人数请咨询经理'],
  'Открытая веранда RiverSide': ['The RiverSide open-air veranda', 'Offene Veranda im RiverSide', 'RiverSide 露天廊台'],
  'Вечернее свадебное торжество на территории RiverSide': [
    'An evening wedding reception on the RiverSide grounds',
    'Abendliche Hochzeitsfeier auf dem RiverSide-Gelände',
    'RiverSide 园区内的晚间婚礼庆典',
  ],
  'Открытый бассейн и шезлонги на пляже RiverSide': [
    'The outdoor pool and loungers at RiverSide beach',
    'Außenpool und Sonnenliegen am RiverSide-Strand',
    'RiverSide 沙滩上的室外泳池和躺椅',
  ],
  'Шезлонги на солнечной террасе': ['Loungers on a sunny terrace', 'Sonnenliegen auf einer sonnigen Terrasse', '阳光露台上的躺椅'],
  'Гости на шезлонгах у бассейна': ['Guests reclining by the pool', 'Gäste auf Liegen am Pool', '在泳池边躺椅上休息的宾客'],
  'Шезлонги с видом на реку': ['Sun loungers overlooking the river', 'Sonnenliegen mit Flussblick', '可欣赏河景的躺椅'],
  'Лестница в открытый бассейн': ['Steps into the outdoor pool', 'Treppe in den Außenpool', '通往室外泳池的台阶'],
  'Общий вид открытого бассейна': ['Wide view of the outdoor pool', 'Übersicht über den Außenpool', '室外泳池全景'],
  'Крытая летняя веранда с плетёной мебелью': [
    'Covered summer veranda with wicker furniture',
    'Überdachte Sommerveranda mit Korbmöbeln',
    '配有藤编家具的有顶夏日露台',
  ],
  'Плетёные кресла вокруг стола на летней веранде': [
    'Wicker chairs around a table on the summer veranda',
    'Korbstühle um einen Tisch auf der Sommerveranda',
    '夏日露台桌旁的藤编椅',
  ],
  'Рум-сервис': [
    'Room service',
    'Zimmerservice',
    '客房送餐',
  ],
  'Блюда буфета Суворовской бани': [
    'Dishes from the Suvorov Bathhouse buffet',
    'Speisen aus dem Buffet des Suworow-Badehauses',
    '苏沃罗夫浴场餐厅的菜品',
  ],
  'Буфет с блюдами русской кухни расположен в общественной Суворовской бане на территории комплекса.': [
    'The public Suvorov Bathhouse at RiverSide has a buffet serving Russian cuisine.',
    'Im öffentlichen Suworow-Badehaus auf dem RiverSide-Gelände gibt es ein Buffet mit russischer Küche.',
    'RiverSide 园区内的苏沃罗夫公共浴场设有供应俄式菜肴的餐厅。',
  ],
  'Закажите еду во время посещения бани.': [
    'Order food during your bathhouse visit.',
    'Sie können vor Ort Essen bestellen.',
    '您可以在浴场体验期间点餐。',
  ],
  'Возьмите блюда навынос.': [
    'Take your meal away.',
    'Nehmen Sie Speisen mit.',
    '您可以打包带走菜品。',
  ],
  'Оформите доставку в номер отеля.': [
    'Have your meal delivered to your hotel room.',
    'Lassen Sie sich Speisen auf Ihr Hotelzimmer liefern.',
    '您可以安排送餐至酒店客房。',
  ],
  'Меню буфета': [
    'Buffet menu',
    'Buffetkarte',
    '餐厅菜单',
  ],
  'Завтраки в отеле': [
    'Hotel breakfast',
    'Frühstück im Hotel',
    '酒店早餐',
  ],
  'Летняя терраса лобби-бара': [
    'Lobby bar summer terrace',
    'Sommerterrasse der Lobbybar',
    '大堂酒吧的夏季露台',
  ],
  'Каждое утро подаём завтрак с 7:00 до 11:00.': [
    'Breakfast is served daily from 7:00 to 11:00.',
    'Wir servieren täglich von 7:00 bis 11:00 Uhr Frühstück.',
    '每天上午 7:00 至 11:00 供应早餐。',
  ],
  'Летом сервируем шведский стол с выбором блюд.': [
    'In summer, choose from a range of dishes at the breakfast buffet.',
    'Im Sommer bietet das Frühstücksbuffet eine Auswahl an Speisen.',
    '夏季提供菜式丰富的自助早餐。',
  ],
  'Зимой выберите завтрак из сет-меню при заселении.': [
    'In winter, choose your set breakfast when you check in.',
    'Im Winter wählen Sie das Frühstücksmenü beim Check-in.',
    '冬季在办理入住时选择早餐套餐。',
  ],
  'Лобби-бар и летняя терраса': [
    'Lobby bar and summer terrace',
    'Lobbybar und Sommerterrasse',
    '大堂酒吧与夏季露台',
  ],
  'Столики и кресла в лобби-баре RiverSide': [
    'Tables and armchairs in the RiverSide lobby bar',
    'Tische und Sessel in der RiverSide-Lobbybar',
    'RiverSide 大堂酒吧内的餐桌和扶手椅',
  ],
  'Летом лобби-бар работает как кафе с открытой террасой. Здесь можно перекусить или заказать напитки, не покидая территорию отеля.': [
    'In summer, the lobby bar is a café with an outdoor terrace. Stop by for a snack or a drink during your stay.',
    'Im Sommer ist die Lobbybar ein Café mit offener Terrasse. Genießen Sie einen Snack oder ein Getränk direkt im Hotel.',
    '夏季，大堂酒吧是设有户外露台的咖啡厅。您无需离开酒店，就能享用简餐和饮品。',
  ],
  'Комплексные обеды': [
    'Set lunches',
    'Mittagsmenüs',
    '午餐套餐',
  ],
  'Салат, суп, горячее блюдо и напиток': [
    'Salad, soup, main course and a drink',
    'Salat, Suppe, Hauptgericht und ein Getränk',
    '沙拉、汤、主菜和饮品',
  ],
  'Обеды и ужины можно согласовать заранее для гостей отеля или группы. Администратор подскажет варианты меню и условия заказа.': [
    'Lunch and dinner can be arranged in advance for hotel guests or groups. Ask reception about menus and ordering terms.',
    'Hotelgäste und Gruppen können Mittag- und Abendessen vorab buchen. Menü und Konditionen erfahren Sie an der Rezeption.',
    '酒店住客或团体可提前预订午餐和晚餐。请向前台咨询菜单选项和订餐条件。',
  ],
  'Банкетное меню': [
    'Banquet menu',
    'Bankettmenü',
    '宴会菜单',
  ],
  'Фуршетный стол с закусками в RiverSide': [
    'Buffet table with appetisers at RiverSide',
    'Buffettisch mit Vorspeisen bei RiverSide',
    'RiverSide 的冷餐台',
  ],
  'Менеджер поможет составить меню для свадьбы, деловой встречи или семейного праздника с учётом формата и количества гостей.': [
    'The manager can help plan a menu for a wedding, business meeting or family celebration, based on the style and number of guests.',
    'Die Veranstaltungsleitung hilft Ihnen, das Menü für eine Hochzeit, ein Geschäftstreffen oder eine Familienfeier passend zum Format und zur Gästezahl zusammenzustellen.',
    '宴会经理会根据活动形式和宾客人数，为婚礼、商务会议或家庭聚会制定菜单。',
  ],
  'Открыть банкетное меню': [
    'View the banquet menu',
    'Bankettmenü ansehen',
    '查看宴会菜单',
  ],
  'Корпоративы в декабре: два формата вашего праздника': [
    'December corporate parties: two ways to celebrate',
    'Firmenfeiern im Dezember: zwei Möglichkeiten zum Feiern',
    '十二月企业聚会：两种庆祝方式',
  ],
  'Сборный корпоратив в стиле 90-х или индивидуальный праздник в банкетном комплексе RiverSide.': [
    'Join a 1990s-themed corporate party or host a private celebration at the RiverSide banquet\u00a0venue.',
    'Gemeinsame Firmenfeier im Stil der 90er-Jahre oder eine private Feier bei RiverSide.',
    '参加九十年代主题企业联欢，或在 RiverSide 宴会区举办专属庆典。',
  ],
  'От 4 500 ₽ за гостя': [
    'From RUB 4,500 per guest',
    'Ab 4.500 ₽ pro Gast',
    '每位宾客 4,500 卢布起',
  ],
  'Декабрь — время подводить итоги года, благодарить команду и отмечать достижения вместе.': [
    'December is a time to look back on the year, thank your team and celebrate your achievements together.',
    'Im Dezember ist es Zeit, auf das Jahr zurückzublicken, Ihrem Team zu danken und gemeinsam Erfolge zu feiern.',
    '十二月是回顾一年、感谢团队并共同庆祝成果的好时机。',
  ],
  'Предлагаем заранее позаботиться о праздничном вечере и выбрать формат, который подойдёт именно вашей компании.': [
    'Plan your festive evening in advance and choose the format that suits your company.',
    'Planen Sie Ihren Festabend im Voraus und wählen Sie das Format, das zu Ihrem Unternehmen passt.',
    '欢迎提前安排庆祝晚宴，选择适合贵公司的活动形式。',
  ],
  'Два варианта организации корпоратива': [
    'Two ways to celebrate with your team',
    'Zwei Formate für Ihre Firmenfeier',
    '企业聚会的两种形式',
  ],
  'Сборный корпоратив в стиле 90-х': [
    'Shared 1990s-themed party',
    'Gemeinsame Feier im Stil der 90er',
    '九十年代主题联欢',
  ],
  'Идеальный формат для небольших компаний и отдельных отделов. Яркая тематическая программа, атмосфера любимой эпохи и возможность провести незабываемый вечер в компании коллег. Вы можете присоединиться к общему празднику своей командой.': [
    'Ideal for small companies and individual departments. Enjoy a lively themed programme, relive a favourite era and spend a memorable evening with your colleagues. Bring your team and join the shared celebration.',
    'Ideal für kleine Unternehmen und einzelne Abteilungen. Ein abwechslungsreiches Themenprogramm und die Atmosphäre der 90er sorgen für einen unvergesslichen Abend mit Ihren Kolleginnen und Kollegen. Feiern Sie mit Ihrem Team beim gemeinsamen Fest mit.',
    '适合小型公司和独立部门。精彩的主题节目带您重温九十年代，与同事共度一个难忘的夜晚。您可以带上团队一起加入联欢。',
  ],
  'Индивидуальный корпоратив': [
    'Private corporate party',
    'Exklusive Firmenfeier',
    '企业专场庆典',
  ],
  'Банкетный комплекс полностью в вашем распоряжении. Вы сами выбираете сценарий вечера, музыку, развлекательную программу и детали мероприятия, чтобы создать праздник в соответствии с вашими пожеланиями.': [
    'The entire banquet venue is yours for the evening. Choose the schedule, music, entertainment and details to create the celebration you want.',
    'Der gesamte Bankettbereich steht Ihnen exklusiv zur Verfügung. Sie wählen den Ablauf, die Musik, das Unterhaltungsprogramm und alle Details selbst, damit die Feier Ihren Wünschen entspricht.',
    '整个宴会区由贵公司专享。您可以自行选择晚宴流程、音乐、娱乐节目和活动细节，举办一场符合您心意的庆典。',
  ],
  'Стоимость и бронирование': [
    'Pricing and booking',
    'Preise und Buchung',
    '价格与预订',
  ],
  'Стоимость — от 4 500 ₽ на человека.': [
    'Prices start at RUB 4,500 per person.',
    'Der Preis beginnt bei 4.500 ₽ pro Person.',
    '每人 4,500 卢布起。',
  ],
  'Количество свободных дат ограничено. Выбирайте подходящий формат и бронируйте дату заранее, чтобы встретить завершение года ярко и в хорошей компании!': [
    'Dates are limited. Choose your format and book in advance to end the year with a lively celebration in good company!',
    'Freie Termine sind begrenzt. Wählen Sie Ihr Format und buchen Sie frühzeitig, um das Jahr in guter Gesellschaft ausklingen zu lassen!',
    '可订日期有限。请选择合适的形式并提前预订，与同事一起热热闹闹地庆祝年末！',
  ],
  'Новый год 2027': [
    'New Year 2027',
    'Silvester 2026/2027',
    '2027 年新年庆典',
  ],
  'Новогодняя ночь в стиле 90-х, праздничная программа и танцы.': [
    'A 1990s-themed New Year’s Eve with a festive programme and dancing.',
    'Silvester im Stil der 90er-Jahre mit Festprogramm und Tanz.',
    '九十年代主题跨年夜，包含节日节目和舞会。',
  ],
  '31 декабря': [
    '31 December',
    '31. Dezember',
    '12 月 31 日',
  ],
  'Свадебный пакет «Всё включено» в RiverSide': [
    'RiverSide all-inclusive wedding package',
    'All-inclusive-Hochzeitspaket bei RiverSide',
    'RiverSide 全包婚礼套餐',
  ],
  'Номер для молодожёнов и торжество в банкетном комплексе RiverSide.': [
    'A room for the newlyweds and a celebration at the RiverSide banquet venue.',
    'Ein Zimmer für das Brautpaar und eine Feier im Bankettsaal.',
    '包含新人客房及 RiverSide 宴会区婚宴。',
  ],
  'В свадебный пакет входит': [
    'What the wedding package includes',
    'Das ist im Hochzeitspaket enthalten',
    '婚礼套餐包含的服务',
  ],
  'Номер в отеле для молодожёнов': [
    'Hotel room for the newlyweds',
    'Hotelzimmer für das Brautpaar',
    '新人酒店客房',
  ],
  'Посещение SPA на 3 часа': [
    'Three-hour spa visit',
    'Drei Stunden im Spa',
    '3 小时水疗体验',
  ],
  'Время для отдыха и перезагрузки.': [
    'Time to relax and recharge.',
    'Zeit zum Entspannen und Abschalten.',
    '放松身心，恢复活力。',
  ],
  'Торжество в банкетном комплексе RiverSide': [
    'Celebration at the RiverSide banquet venue',
    'Feier im RiverSide-Bankettbereich',
    '在 RiverSide 宴会区举办庆典',
  ],
  'Условия бронирования': [
    'Booking terms',
    'Buchungsbedingungen',
    '预订条件',
  ],
  'Предложение действует при условии предварительного бронирования от 25 персон.': [
    'The offer requires advance booking for at least 25 guests.',
    'Das Angebot gilt bei Vorausbuchung für mindestens 25 Gäste.',
    '优惠须提前预订，25 位宾客起订。',
  ],
  'От 25 гостей': [
    'For 25 or more guests',
    'Ab 25 Gästen',
    '25 位宾客起订',
  ],
  'Ваш повод для праздника': [
    'A special occasion worth celebrating',
    'Ihr Anlass zum Feiern',
    '为特别的日子庆祝',
  ],
  'Банкетное меню, обслуживание и зал в одном предложении RiverSide.': [
    'A banquet menu, service and venue in one RiverSide package.',
    'Bankettmenü, Service und Veranstaltungsraum in einem RiverSide-Paket.',
    'RiverSide 套餐包含宴会菜单、服务和场地。',
  ],
  'Банкетное предложение': [
    'Banquet package',
    'Bankettangebot',
    '宴会套餐',
  ],
  'Накрытые столы в банкетном зале RiverSide': [
    'Tables set in the RiverSide banquet hall',
    'Gedeckte Tische im Bankettsaal des RiverSide',
    'RiverSide 宴会厅内布置好的餐桌',
  ],
  'Невеста в номере RiverSide': [
    'Bride in a RiverSide hotel room',
    'Braut in einem Hotelzimmer des RiverSide',
    'RiverSide 酒店客房内的新娘',
  ],
  'Информация для гостей комплекса RiverSide о способах оплаты услуг и заказов.': [
    'Payment information for RiverSide guests booking services or placing orders.',
    'Zahlungsinformationen für RiverSide-Gäste, die Leistungen buchen oder Bestellungen aufgeben.',
    '面向 RiverSide 宾客的服务和订单付款说明。',
  ],
  'Порядок оформления заказа и справочная информация для гостей комплекса RiverSide.': [
    'How to place an order and practical information for RiverSide guests.',
    'Bestellablauf und praktische Informationen für Gäste von RiverSide.',
    'RiverSide 宾客的下单流程和实用信息。',
  ],
  'Где находится комплекс RiverSide и сколько ехать до центра?': [
    'Where is RiverSide and how far is it from the city centre?',
    'Wo liegt RiverSide und wie weit ist es vom Stadtzentrum entfernt?',
    'RiverSide 在哪里？到市中心需要多久？',
  ],
  'Комплекс находится в Калининграде, на Ялтинской улице, 20А. Поездка до центра города занимает около 10 минут.': [
    'RiverSide is at 20A Yaltinskaya Street, Kaliningrad. The city centre is about 10 minutes away by car.',
    'RiverSide liegt in Kaliningrad, Jaltinskaja-Straße 20A. Die Fahrt ins Stadtzentrum dauert etwa 10 Minuten.',
    'RiverSide 位于加里宁格勒雅尔塔街 20A 号，开车到市中心约 10 分钟。',
  ],
  'Есть ли у RiverSide бесплатная парковка?': [
    'Does RiverSide have free parking?',
    'Gibt es bei RiverSide kostenlose Parkplätze?',
    'RiverSide 提供免费停车吗？',
  ],
  'Да, для гостей комплекса предусмотрена бесплатная парковка на территории.': [
    'Yes. Guests can park on the grounds free of charge.',
    'Ja. Gäste können kostenlos auf dem Gelände parken.',
    '提供。宾客可在园区内免费停车。',
  ],
  'Как забронировать номер в отеле?': [
    'How do I book a hotel room?',
    'Wie buche ich ein Hotelzimmer?',
    '如何预订酒店客房？',
  ],
  'Выберите даты и количество гостей в форме бронирования. Актуальные цены и доступность показывает TravelLine. Получить помощь с выбором номера можно по телефону +7 (4012) 66-30-20.': [
    'Select your dates and number of guests in the booking form. TravelLine shows current rates and availability. For help choosing a room, call +7 (4012) 66-30-20.',
    'Wählen Sie im Buchungsformular Zeitraum und Gästezahl aus. TravelLine zeigt aktuelle Preise und Verfügbarkeiten. Hilfe bei der Zimmerwahl erhalten Sie unter +7 (4012) 66-30-20.',
    '在预订表单中选择日期和入住人数。TravelLine 会显示实时房价和可订房型。如需帮助选择客房，请致电 +7 (4012) 66-30-20。',
  ],
  'Когда подают завтрак?': [
    'When is breakfast served?',
    'Wann gibt es Frühstück?',
    '早餐几点供应？',
  ],
  'Завтраки подают с 7:00 до 11:00 за дополнительную плату. Условия питания и включённые услуги зависят от выбранного тарифа.': [
    'Breakfast is served from 7:00 to 11:00 for an additional charge. Meals and included services depend on your rate.',
    'Frühstück wird von 7:00 bis 11:00 Uhr gegen Aufpreis serviert. Verpflegung und enthaltene Leistungen hängen vom gebuchten Tarif ab.',
    '早餐供应时间为 7:00 至 11:00，需另付费。餐饮和所含服务以所选房价方案为准。',
  ],
  'Можно ли заселиться раньше или оставить багаж?': [
    'Can I check in early or leave my luggage?',
    'Kann ich früher einchecken oder mein Gepäck abgeben?',
    '可以提前入住或寄存行李吗？',
  ],
  'Раннее заселение возможно, если номер уже готов. Вещи можно оставить у администратора до заезда и после выезда.': [
    'Early check-in is possible if your room is ready. You can leave luggage at reception before check-in and after check-out.',
    'Ein früher Check-in ist möglich, sobald Ihr Zimmer bereit ist. Vor dem Check-in und nach dem Check-out können Sie Gepäck an der Rezeption abgeben.',
    '如客房已准备好，可以提前入住。入住前和退房后均可在前台寄存行李。',
  ],
  'Где в отеле набрать питьевую воду?': [
    'Where can I get drinking water at the hotel?',
    'Wo bekomme ich im Hotel Trinkwasser?',
    '酒店哪里可以取饮用水？',
  ],
  'На каждом этаже есть кулер с горячей и холодной водой.': [
    'There is a hot and cold water dispenser on every floor.',
    'Auf jeder Etage gibt es einen Spender mit warmem und kaltem Wasser.',
    '每层楼均配有冷热饮水机。',
  ],
  'Можно ли заказать экскурсию или арендовать автомобиль?': [
    'Can I book a tour or rent a car?',
    'Kann ich eine Tour buchen oder ein Auto mieten?',
    '可以预订观光行程或租车吗？',
  ],
  'Администратор отеля подскажет, как забронировать экскурсию и арендовать автомобиль во время проживания.': [
    'Hotel reception can tell you how to book tours and hire a car during your stay.',
    'Die Hotelrezeption hilft Ihnen bei der Buchung von Touren und Mietwagen während Ihres Aufenthalts.',
    '入住期间，酒店前台可以提供观光预订和租车信息。',
  ],
  'Какие бани есть в RiverSide?': [
    'What bathhouses are available at RiverSide?',
    'Welche Badehäuser gibt es bei RiverSide?',
    'RiverSide 有哪些浴场？',
  ],
  'Можно ли взять еду с собой или заказать в номер?': [
    'Can I order food to take away or to my room?',
    'Kann ich Essen zum Mitnehmen oder aufs Zimmer bestellen?',
    '餐食可以外带或送到客房吗？',
  ],
  'Буфет Суворовской бани готовит блюда навынос. Там же можно заказать доставку в номер отеля. Меню и время доставки уточняйте у администратора.': [
    'The Suvorov Bathhouse buffet offers takeaway and delivery to hotel rooms. Ask reception about menus and delivery times.',
    'Das Buffet im Suworow-Badehaus bietet Speisen zum Mitnehmen und Lieferung aufs Zimmer an. Fragen Sie an der Rezeption nach der Speisekarte und den Lieferzeiten.',
    '苏沃罗夫浴场餐厅提供外带和客房送餐。请向前台咨询菜单与送餐时间。',
  ],
  'Как работает пляж и бассейн?': [
    'How do the beach and pool operate?',
    'Wie sind die Öffnungszeiten von Strand und Pool?',
    '沙滩和泳池如何开放？',
  ],
  'Пляж открыт летом с учётом погоды. Для гостей отеля посещение пляжа входит в стоимость проживания, остальные посетители оплачивают вход. Для дневного сеанса шезлонг бронируют заранее. В бассейн допускаются гости от 18 лет с документом. Дневной сеанс — 10:00–18:00, вечерний — 19:00–23:00.': [
    'The beach opens in summer, weather permitting. Beach admission is included for hotel guests. Other visitors pay an entry fee. Book a sun lounger in advance for the daytime session. Guests must be at least 18 and show ID to enter the pool. Daytime session: 10:00–18:00. Evening session: 19:00–23:00.',
    'Der Strand ist im Sommer je nach Wetterlage geöffnet. Für Hotelgäste ist der Strandzugang im Übernachtungspreis enthalten. Andere Besucher zahlen Eintritt. Reservieren Sie vorab eine Liege für die Tagesbadezeit. Zutritt zum Pool ist ab 18 Jahren mit Ausweis möglich. Tagesbadezeit: 10:00–18:00 Uhr. Abendbadezeit: 19:00–23:00 Uhr.',
    '沙滩在夏季视天气开放。酒店住客的住宿费用已包含沙滩入场，其他访客需购票。日间场次需提前预订躺椅。泳池仅限年满 18 岁且出示身份证件的宾客入场。日间场次 10:00–18:00，晚间场次 19:00–23:00。',
  ],
  'Что входит в аренду банкетного комплекса?': [
    'What is included when I hire the banquet venue?',
    'Was ist in der Miete des Bankettbereichs enthalten?',
    '租用宴会场地包含哪些内容？',
  ],
  'Гостям доступны банкетный зал, застеклённая беседка на берегу реки и открытая веранда. Условия, меню и итоговую стоимость менеджер согласует индивидуально.': [
    'There is a banquet hall, a glass riverside pavilion and an outdoor terrace. The manager will arrange the terms, menu and final price with you.',
    'Zur Wahl stehen ein Bankettsaal, ein verglaster Pavillon am Fluss und eine offene Terrasse. Die Veranstaltungsleitung stimmt Bedingungen, Menü und Gesamtpreis individuell mit Ihnen ab.',
    '可选择宴会厅、河畔玻璃亭或户外露台。宴会经理会与您单独商定条件、菜单和最终价格。',
  ],
  'Можно ли приехать с детьми?': [
    'Can I bring children?',
    'Kann ich mit Kindern anreisen?',
    '可以带孩子入住吗？',
  ],
  'В отеле есть семейные номера. Детских кроваток ограниченное количество, поэтому их нужно резервировать заранее.': [
    'The hotel has family rooms. Cots are limited and must be booked in advance.',
    'Das Hotel verfügt über Familienzimmer. Kinderbetten sind nur in begrenzter Zahl verfügbar und müssen vorab reserviert werden.',
    '酒店提供家庭客房。婴儿床数量有限，须提前预订。',
  ],
  'Как организовать свадьбу или конференцию?': [
    'How do I organise a wedding or conference?',
    'Wie organisiere ich eine Hochzeit oder Konferenz?',
    '如何安排婚礼或会议？',
  ],
  'Оставьте заявку на странице мероприятий или позвоните банкетному менеджеру по телефону +7 (4012) 99-15-99. В комплексе доступны несколько пространств для выездных церемоний и деловых мероприятий.': [
    'Submit an enquiry on the Events page or call the banquet manager on +7 (4012) 99-15-99. RiverSide offers several spaces for wedding ceremonies and business events.',
    'Senden Sie eine Anfrage über die Veranstaltungsseite oder rufen Sie die Veranstaltungsleitung unter +7 (4012) 99-15-99 an. RiverSide bietet mehrere Räumlichkeiten für Trauungen und geschäftliche Veranstaltungen.',
    '请在活动页面提交咨询，或致电宴会经理 +7 (4012) 99-15-99。园区内设有多个可举办婚礼仪式和商务活动的场地。',
  ],
  'Питание в комплексе': [
    'Dining at RiverSide',
    'Gastronomie bei RiverSide',
    'RiverSide 餐饮',
  ],
  'Завтраки в отеле RiverSide, буфет Суворовской бани, румсервис, летняя терраса и банкетное меню.': [
    'Hotel breakfast, the Suvorov Bathhouse buffet, room service, a summer terrace and a banquet menu at RiverSide.',
    'Frühstück, Buffet im Suworow-Badehaus, Zimmerservice, Sommerterrasse und Bankettmenü bei RiverSide.',
    'RiverSide 提供酒店早餐、苏沃罗夫浴场餐厅、客房送餐、夏季露台和宴会菜单。',
  ],
  'Банкеты и мероприятия': [
    'Banquets and events',
    'Bankette und Veranstaltungen',
    '宴会与活动',
  ],
  'До 70 гостей': [
    'Up to 70 guests',
    'Bis zu 70 Gäste',
    '最多 70 位宾客',
  ],
  'Зал для свадеб, корпоративов и конференций. Наличие нужного оборудования уточните у менеджера.': [
    'A hall for weddings, corporate events and conferences. Ask the coordinator about equipment availability.',
    'Ein Saal für Hochzeiten, Firmenfeiern und Konferenzen. Fragen Sie unser Team nach der verfügbaren Technik.',
    '适合举办婚礼、企业活动和会议。请向活动经理确认所需设备是否可用。',
  ],
  'До 30 гостей': [
    'Up to 30 guests',
    'Bis zu 30 Gäste',
    '最多 30 位宾客',
  ],
  'Камерная площадка с панорамным видом на реку.': [
    'An intimate venue with panoramic river views.',
    'Ein kleiner Veranstaltungsraum mit Panoramablick auf den Fluss.',
    '小型聚会场地，可饱览河景。',
  ],
  'На свежем воздухе': [
    'In the open air',
    'Unter freiem Himmel',
    '户外空间',
  ],
  'Веранда с ротанговой мебелью для отдыха, общения и интерактивных программ.': [
    'A terrace with rattan furniture for relaxing, socialising and interactive activities.',
    'Eine Terrasse mit Rattanmöbeln zum Entspannen, für Gespräche und gemeinsame Aktivitäten.',
    '配有藤编家具的露台，适合休息、聊天和开展互动活动。',
  ],
  'Красивая церемония в атмосфере вашего праздника.': [
    'A beautiful ceremony that feels part of your celebration.',
    'Eine stimmungsvolle Trauung, die ganz zu Ihrer Feier passt.',
    '让婚礼仪式融入整场庆典的氛围。',
  ],
  'Возможность арендовать целую пляжную территорию с баром и подогреваемым бассейном. Условия обсуждаются индивидуально.': [
    'Reserve the entire beach area, including the bar and heated pool, for your guests. Hire terms are agreed individually.',
    'Mieten Sie den gesamten Strandbereich mit Bar und beheiztem Pool für Ihre Gäste. Die Konditionen vereinbaren wir individuell mit Ihnen.',
    '您可为宾客包下整个沙滩区，包括酒吧和恒温泳池。具体租赁条件可单独商定。',
  ],
  'Особенное начало самого важного дня в комфортной атмосфере отеля.': [
    'A special start to your wedding day in the comfort of the hotel.',
    'Beginnen Sie Ihren Hochzeitstag in aller Ruhe und in der angenehmen Atmosphäre des Hotels.',
    '在酒店舒适的氛围中，迎接婚礼当天的第一个特别时刻。',
  ],
  'Причал для эффектного появления': [
    'A grand entrance at the pier',
    'Ein stilvoller Auftritt am Anleger',
    '从码头乘船登场',
  ],
  'Необычный выход к месту торжества по воде, который точно запомнится гостям.': [
    'Arrive at your celebration by water and give your guests an entrance to remember.',
    'Eine Ankunft auf dem Wasserweg, die Ihren Gästen in Erinnerung bleibt.',
    '乘船抵达庆典现场，给宾客留下难忘的印象。',
  ],
  'Свадьбы, семейные праздники и деловые встречи на берегу реки.': [
    'Weddings, family celebrations and business meetings by the river.',
    'Hochzeiten, Familienfeiern und Geschäftstreffen am Fluss.',
    '在河畔举办婚礼、家庭聚会和商务会议。',
  ],
  'Как мы организуем ваше мероприятие:': [
    'How we plan your event',
    'So planen wir Ihre Veranstaltung',
    '我们如何为您筹办活动',
  ],
  'Обсуждаем ваши идеи.': [
    'We start with your ideas.',
    'Wir besprechen Ihre Ideen.',
    '了解您的想法。',
  ],
  'Продумываем меню.': [
    'We plan the menu.',
    'Wir stellen das Menü zusammen.',
    '为您搭配菜单。',
  ],
  'Готовим пространство.': [
    'We set up the venue.',
    'Wir bereiten die Räume vor.',
    '布置活动场地。',
  ],
  'Доверьте RiverSide организацию важных событий вашей жизни. Мы поможем воплотить ваши идеи в жизнь, продумав детали и создав комфортные условия для праздника. Наша задача — освободить вас от организационных забот, чтобы вы могли наслаждаться каждым моментом.': [
    'Let RiverSide plan the occasions that matter most to you. We bring your ideas to life, take care of the details and make sure your guests feel at home. With the planning in our hands, you can enjoy every moment of your celebration.',
    'Vertrauen Sie RiverSide die Planung Ihrer besonderen Anlässe an. Wir setzen Ihre Ideen um, achten auf die Details und schaffen eine Atmosphäre, in der sich Ihre Gäste wohlfühlen. Wir kümmern uns um die Organisation, damit Sie jeden Augenblick Ihrer Feier genießen können.',
    '人生中的重要时刻，可以放心交给 RiverSide 筹办。我们会把您的想法化为现实，细心安排每个环节，营造舒适的庆典氛围。筹备工作由我们打理，您只需尽情享受相聚的每一刻。',
  ],
  'Не просто банкетный зал, а целый банкетный комплекс': [
    'Riverside venues for every part of your celebration',
    'Ein ganzes Ensemble von Veranstaltungsräumen',
    '多处宴会场地，尽在 RiverSide',
  ],
  'В RiverSide есть три уникальные локации, чтобы подобрать пространство под формат и настроение вашего события:': [
    'RiverSide has three distinctive venues. Choose the one that suits the format and mood of your event:',
    'Bei RiverSide können Sie zwischen drei unterschiedlichen Veranstaltungsorten wählen, passend zum Rahmen und zur Stimmung Ihrer Feier:',
    'RiverSide 设有三处各具特色的场地，您可按活动形式和氛围选择：',
  ],
  'Дорожка к выездной свадебной церемонии на берегу реки': [
    'Path to an outdoor wedding ceremony by the river',
    'Weg zur Trauung im Freien am Fluss',
    '通往河畔户外婚礼仪式区的小径',
  ],
  'Гости поднимают бокалы за праздничным столом со свечами': [
    'Guests raising their glasses at a candlelit banquet table',
    'Gäste erheben ihre Gläser an einer festlich gedeckten Tafel mit Kerzen',
    '宾客在烛光映照的宴会餐桌旁举杯',
  ],
  'Гости с бенгальскими огнями у банкетного зала': [
    'Guests holding sparklers outside the banquet hall',
    'Gäste mit Wunderkerzen vor dem Bankettsaal',
    '宾客在宴会厅外手持仙女棒',
  ],
  'Подруги в тёмных платьях между павильонами': [
    'Friends in dark dresses standing between the pavilions',
    'Freundinnen in dunklen Kleidern zwischen den Pavillons',
    '几位身穿深色连衣裙的女性朋友站在凉亭之间',
  ],
  'Гостья у фотозоны с чёрно-белыми шарами на дне рождения': [
    'A guest at a birthday photo backdrop decorated with black and white balloons',
    'Eine Besucherin einer Geburtstagsfeier vor einer Fotokulisse mit schwarzen und weißen Luftballons',
    '一位女宾站在生日派对的黑白气球拍照区旁',
  ],
  'Молодожёны у зелёной арки на набережной': [
    'Newlyweds beside a green arch on the waterfront',
    'Das Brautpaar an einem grünen Bogen an der Uferpromenade',
    '新婚夫妇站在河滨步道的绿色拱门旁',
  ],
  'Жених надевает кольцо на руку невесты': [
    'The groom slipping a ring onto the bride’s finger',
    'Der Bräutigam steckt der Braut den Ring an den Finger',
    '新郎为新娘戴上戒指',
  ],
  'Невеста с букетом белых цветов на солнце': [
    'A bride in the sunlight holding a bouquet of white flowers',
    'Die Braut im Sonnenlicht mit einem Strauß weißer Blumen',
    '阳光下的新娘手捧白色花束',
  ],
  'Молодожёны у чёрного автомобиля перед отелем': [
    'Newlyweds beside a black car in front of the hotel',
    'Das Brautpaar neben einem schwarzen Auto vor dem Hotel',
    '新婚夫妇站在酒店门前的一辆黑色轿车旁',
  ],
  'Светлый банкетный зал с голубой сервировкой и прозрачными стульями': [
    'A bright banquet hall with light blue table settings and transparent chairs',
    'Heller Bankettsaal mit hellblau gedeckten Tischen und transparenten Stühlen',
    '明亮的宴会厅内，桌面以浅蓝色布置，配有透明座椅',
  ],
  'Серебристый подсвечник на праздничном столе': [
    'Silver candleholder on a banquet table',
    'Silberfarbener Kerzenhalter auf einem Festtisch',
    '宴会餐桌上的银色烛台',
  ],
  'Молодожёны целуются у цветочной арки на берегу реки': [
    'Newlyweds kissing by a flower arch on the riverbank',
    'Ein Brautpaar küsst sich an einem Blumenbogen am Flussufer',
    '新婚夫妇在河畔的花拱门旁亲吻',
  ],
  'Круглые столы с тёмными скатертями в светлом зале с подвесными растениями': [
    'Round tables with dark tablecloths in a bright hall with hanging plants',
    'Runde Tische mit dunklen Tischdecken in einem hellen Saal mit Hängepflanzen',
    '明亮的宴会厅里摆着铺有深色桌布的圆桌，上方悬挂着绿植',
  ],
  'Накрытые столы у панорамных окон с видом на реку': [
    'Set tables by panoramic windows overlooking the river',
    'Gedeckte Tische an Panoramafenstern mit Blick auf den Fluss',
    '河景落地窗旁摆好餐具的餐桌',
  ],
  'Пространство для продуктивной работы и делового общения.': [
    'A place to get things done and make business connections.',
    'Ein Ort für konzentriertes Arbeiten und geschäftlichen Austausch.',
    '一处适合高效工作与商务交流的空间。',
  ],
  'Вместимость: до 90 человек.': [
    'Capacity: up to 90 people.',
    'Kapazität: bis zu 90 Personen.',
    '最多可容纳 90 人。',
  ],
  'Конференции и деловые мероприятия': [
    'Conferences and business events',
    'Konferenzen und Firmenveranstaltungen',
    '会议与商务活动',
  ],
  'Банкетный зал RiverSide легко адаптируется под формат вашего мероприятия: от официальных конференций и презентаций до бизнес-завтраков и встреч с партнёрами. Зал оснащён современным оборудованием, необходимым для проведения деловых событий, а гибкая организация пространства позволяет комфортно разместить всех участников.': [
    'The RiverSide banquet hall can be arranged for formal conferences, presentations, business breakfasts and meetings with partners. Modern equipment supports your event, while the flexible layout keeps every participant comfortable.',
    'Der Bankettsaal von RiverSide lässt sich für formelle Konferenzen und Präsentationen ebenso einrichten wie für ein Geschäftsfrühstück oder ein Treffen mit Geschäftspartnern. Moderne Veranstaltungstechnik und eine flexible Raumaufteilung bieten allen Teilnehmenden einen komfortablen Rahmen.',
    '从正式会议、演示活动到商务早餐会和合作伙伴会谈，RiverSide 宴会厅都可按需布置。厅内配备现代化会议设备，灵活的空间布局让每位与会者都能舒适入座。',
  ],
  'Мероприятия и банкеты': [
    'Events and banquets',
    'Veranstaltungen und Bankette',
    '活动和宴会',
  ],
  'Банкетный зал, беседка и веранда на берегу реки в Калининграде для свадьбы, праздника или конференции.': [
    'A riverside banquet hall, pavilion and terrace in Kaliningrad for a wedding, celebration or conference.',
    'Bankettsaal, Pavillon und Terrasse am Fluss in Kaliningrad für Hochzeiten, Feiern und Konferenzen.',
    '加里宁格勒河畔宴会厅、玻璃亭和露台，适合举办婚礼、庆祝活动和会议。',
  ],
  'Пляж и бассейн': [
    'Beach and pool',
    'Strand und Pool',
    '沙滩和泳池',
  ],
  'Летняя площадка RiverSide в Калининграде с открытыми бассейнами, шезлонгами, террасой и лобби-баром.': [
    'RiverSide’s summer venue in Kaliningrad with outdoor pools, sun loungers, a terrace and a lobby bar.',
    'Der RiverSide-Sommerbereich in Kaliningrad mit Außenpools, Sonnenliegen, Terrasse und Lobbybar.',
    'RiverSide 在加里宁格勒的夏季休闲区设有露天泳池、躺椅、露台和大堂酒吧。',
  ],
  'Спецпредложения': [
    'Special offers',
    'Sonderangebote',
    '特别优惠',
  ],
  'Свадебный пакет и банкетные предложения в RiverSide.': [
    'Wedding and banquet offers at RiverSide.',
    'Hochzeits- und Bankettangebote bei RiverSide.',
    'RiverSide 婚礼套餐及宴会优惠。',
  ],
  'Скидка 20% на посещение Суворовской бани': [
    '20% off admission to the Suvorov Bathhouse',
    '20 % Rabatt auf den Eintritt ins Suworow-Badehaus',
    '苏沃洛夫浴场门票八折',
  ],
  'Для гостей отеля': ['For hotel guests', 'Für Hotelgäste', '酒店住客专享'],
  'Парная Суворовской бани': ['Steam room at Suvorov Bathhouse', 'Dampfbad im Suworow-Badehaus', '苏沃洛夫浴场的蒸汽浴室'],
  'Во время проживания в RiverSide можно посетить русскую парную со скидкой.': [
    'Enjoy a discount on the Russian steam bath during your stay at RiverSide.',
    'Während Ihres Aufenthalts im RiverSide erhalten Sie eine Ermäßigung für das russische Dampfbad.',
    '入住 RiverSide 期间，您可以优惠价格体验俄式蒸汽浴。',
  ],
  'Аромапарение в подарок при посещении номерных бань': [
    'Complimentary aromatic steam ritual with a private bathhouse visit',
    'Ein kostenloses Aroma-Dampfbad beim Besuch eines privaten Badehauses',
    '使用私人浴室即可获赠芳香蒸浴体验',
  ],
  'По предварительной записи.': [
    'Please book in advance.',
    'Bitte vorab reservieren.',
    '请提前预约。',
  ],
  'Калининградский релакс': [
    'Kaliningrad break',
    'Auszeit in Kaliningrad',
    '加里宁格勒休闲套餐',
  ],
  'Архивное мартовское предложение RiverSide для жителей Калининграда и области.': [
    'A past RiverSide March offer for residents of Kaliningrad and the region.',
    'Ein früheres RiverSide-Märzangebot für Einwohner von Kaliningrad und der Region.',
    'RiverSide 曾为加里宁格勒市及该州居民推出的三月优惠。',
  ],
  'О комплексе RiverSide': [
    'About RiverSide',
    'Über RiverSide',
    '关于 RiverSide',
  ],
  'Городской загородный клуб на берегу реки в Калининграде с отелем, банями, пляжем и банкетными площадками.': [
    'A riverside country club in Kaliningrad with a hotel, bathhouses, beach and event venues.',
    'Ein Country Club am Fluss in Kaliningrad mit Hotel, Badehäusern, Strand und Veranstaltungsräumen.',
    '位于加里宁格勒河畔的度假俱乐部，设有酒店、浴场、沙滩及宴会场地。',
  ],
  'Вопросы и ответы': [
    'Frequently asked questions',
    'Häufig gestellte Fragen',
    '常见问题',
  ],
  'Ответы на вопросы о бронировании RiverSide, завтраках, парковке, банях, пляже и организации мероприятий.': [
    'Answers about RiverSide bookings, breakfast, parking, bathhouses, the beach and event planning.',
    'Antworten zu Buchungen, Frühstück, Parken, Badehäusern, Strand und Veranstaltungsplanung bei RiverSide.',
    '关于 RiverSide 预订、早餐、停车、浴场、沙滩和活动安排的常见问题。',
  ],
  'Контакты и как добраться': [
    'Contact and directions',
    'Kontakt und Anfahrt',
    '联系方式和路线',
  ],
  'Телефоны RiverSide, адрес отеля на Ялтинской улице, парковка и маршрут на карте Калининграда.': [
    'RiverSide phone numbers, hotel address on Yaltinskaya Street, parking and directions in Kaliningrad.',
    'RiverSide-Telefonnummern, Hoteladresse in der Jaltinskaja-Straße, Parkmöglichkeiten und Anfahrt in Kaliningrad.',
    'RiverSide 的电话、雅尔塔街酒店地址、停车信息及加里宁格勒市内路线。',
  ],
  'Правовая информация': [
    'Legal information',
    'Rechtliche Informationen',
    '法律信息',
  ],
  'Документы отеля RiverSide и ООО «Пицарита», правила проживания, договор оферты и выписка из реестра.': [
    'Documents for RiverSide Hotel and Pizzarita LLC, hotel rules, the public offer agreement and the register extract.',
    'Dokumente des RiverSide Hotels und der Pizzarita GmbH, Hotelordnung, öffentliches Vertragsangebot und Registerauszug.',
    'RiverSide 酒店及 Pizzarita 有限责任公司的文件、酒店规定、公开要约协议及统一注册登记摘录。',
  ],
  'Справочная информация': [
    'Guest information',
    'Gästeinformation',
    '宾客指南',
  ],
  'Способы оплаты и оформление заказа в RiverSide.': [
    'Payment methods and ordering at RiverSide.',
    'Zahlungsarten und Bestellablauf bei RiverSide.',
    'RiverSide 的付款方式和下单流程。',
  ],
  'ООО Отель «Риверсайд»': [
    'RiverSide Hotel LLC',
    'RiverSide Hotel GmbH (OOO)',
    'RiverSide 酒店有限责任公司',
  ],
  'Политика конфиденциальности отеля': [
    'Hotel privacy policy',
    'Datenschutzerklärung des Hotels',
    '酒店隐私政策',
  ],
  'Политика обработки персональных данных отеля': [
    'Hotel personal data processing policy',
    'Richtlinie des Hotels zur Verarbeitung personenbezogener Daten',
    '酒店个人数据处理政策',
  ],
  'Правила проживания в отеле': [
    'Hotel rules',
    'Hotelordnung',
    '酒店入住规定',
  ],
  'Договор оферты отеля': [
    'Hotel public offer agreement',
    'Öffentliches Vertragsangebot des Hotels',
    '酒店公开要约协议',
  ],
  'Выписка из единого реестра': [
    'Extract from the unified register',
    'Auszug aus dem einheitlichen Register',
    '统一注册登记摘录',
  ],
  'ООО «Пицарита»': [
    'Pizzarita LLC',
    'Pizzarita GmbH (OOO)',
    'Pizzarita 有限责任公司',
  ],
  'Политика конфиденциальности ООО «Пицарита»': [
    'Pizzarita LLC privacy policy',
    'Datenschutzerklärung von Pizzarita GmbH (OOO)',
    'Pizzarita 有限责任公司隐私政策',
  ],
  'Политика обработки персональных данных ООО «Пицарита»': [
    'Pizzarita LLC personal data processing policy',
    'Richtlinie von Pizzarita GmbH (OOO) zur Verarbeitung personenbezogener Daten',
    'Pizzarita 有限责任公司个人数据处理政策',
  ],
  'Согласие на обработку персональных данных': [
    'Consent to personal data processing',
    'Einwilligung in die Verarbeitung personenbezogener Daten',
    '个人数据处理同意书',
  ],
  'Завтраки, лобби-бар, буфет и доставка в номер.': [
    'Breakfast, lobby bar, buffet and room service.',
    'Frühstück, Lobbybar, Buffet und Zimmerservice.',
    '早餐、大堂酒吧、浴场餐厅和客房送餐。',
  ],
  'Выберите формат': [
    'Dining options',
    'Gastronomieangebote',
    '餐饮选择',
  ],
  'Актуальное меню и доступность отдельных услуг уточняйте перед визитом.': [
    'Check the current menu and availability of individual services before your visit.',
    'Erkundigen Sie sich vor Ihrem Besuch nach der aktuellen Karte und den verfügbaren Leistungen.',
    '到访前请确认最新菜单和各项服务是否开放。',
  ],
  'Форматы питания': [
    'Dining options',
    'Gastronomieangebote',
    '餐饮选择',
  ],
  'Барная карта': [
    'Drinks menu',
    'Getränkekarte',
    '饮品单',
  ],
  'Континентальные завтраки': [
    'Continental breakfasts',
    'Kontinentales Frühstück',
    '欧陆式早餐',
  ],
  'Банкетный зал': [
    'Banquet hall',
    'Bankettsaal',
    '宴会厅',
  ],
  'Для торжеств и мероприятий в кругу до 70 гостей.': [
    'For celebrations and events of up to 70 guests.',
    'Für Feiern und Veranstaltungen mit bis zu 70 Gästen.',
    '适合举办最多 70 位宾客的庆典及各类活动。',
  ],
  'Стеклянная беседка у реки': [
    'Glass pavilion',
    'Verglaster Pavillon am Fluss',
    '河畔玻璃亭',
  ],
  'Уютная площадка с видом на реку для компании до 30 человек.': [
    'An intimate setting with river views for groups of up to 30.',
    'Ein gemütlicher Rahmen mit Flussblick für bis zu 30 Personen.',
    '可欣赏河景的温馨场地，适合最多 30 人的聚会。',
  ],
  'Открытая веранда': [
    'Outdoor terrace',
    'Offene Terrasse',
    '户外露台',
  ],
  'Уютная ротанговая мебель для отдыха, общения и интерактивных программ.': [
    'Comfortable rattan furniture for relaxing, socialising and group activities.',
    'Bequeme Rattanmöbel zum Entspannen, für Gespräche und gemeinsame Aktivitäten.',
    '舒适的藤编家具，适合休息、交流和开展互动活动。',
  ],
  'Выездная регистрация': [
    'On-site wedding ceremony',
    'Trauung vor Ort',
    '现场婚礼仪式',
  ],
  'Проведите свадебную церемонию на территории комплекса.': [
    'Hold your wedding ceremony on the RiverSide grounds.',
    'Feiern Sie Ihre Trauung auf dem RiverSide-Gelände.',
    '可在 RiverSide 园区内举行婚礼仪式。',
  ],
  'Приватный пляж': [
    'Private beach',
    'Privatstrand',
    '私人沙滩',
  ],
  'Летом пляжную территорию с баром и подогреваемым бассейном можно арендовать для своей компании. Условия обсуждаются индивидуально.': [
    'In summer, your group can book the beach area with its bar and heated pool. Terms are arranged individually.',
    'Im Sommer kann Ihre Gruppe den Strandbereich mit Bar und beheiztem Pool exklusiv mieten. Die Bedingungen werden individuell vereinbart.',
    '夏季可包租设有酒吧和恒温泳池的沙滩区。具体条件可另行商定。',
  ],
  'Утро жениха и невесты': [
    'The wedding morning',
    'Hochzeitsmorgen',
    '婚礼当天早晨',
  ],
  'Начните день свадьбы и подготовьтесь к торжеству в номере отеля.': [
    'Start your wedding day and get ready for the celebration in a hotel room.',
    'Beginnen Sie Ihren Hochzeitstag im Hotelzimmer und bereiten Sie sich dort auf die Feier vor.',
    '婚礼当天可在酒店客房准备仪式。',
  ],
  'Причал у реки': [
    'Riverside pier',
    'Anlegesteg am Fluss',
    '河畔码头',
  ],
  'К месту торжества можно прибыть по воде.': [
    'You can arrive at the celebration by water.',
    'Sie können auf dem Wasserweg zur Feier anreisen.',
    '您可以乘船抵达活动场地。',
  ],
  'Помощь в организации': [
    'Planning assistance',
    'Unterstützung bei der Planung',
    '活动筹办协助',
  ],
  'Обсудите детали с банкетным менеджером.': [
    'Discuss the details with the banquet manager.',
    'Besprechen Sie die Details mit der Veranstaltungsleitung.',
    '请与宴会经理沟通活动细节。',
  ],
  'Парковка для гостей': [
    'Guest parking',
    'Parkplätze für Gäste',
    '宾客停车',
  ],
  'На территории комплекса есть просторная парковка.': [
    'There is ample parking on the grounds.',
    'Auf dem Gelände stehen zahlreiche Parkplätze zur Verfügung.',
    '园区内设有宽敞的停车场。',
  ],
  'Мероприятия в RiverSide — особенные события в особенном месте': [
    'Events at RiverSide: a special setting for your occasion',
    'Veranstaltungen bei RiverSide: ein besonderer Ort für besondere Anlässe',
    'RiverSide 活动：在特别的地方庆祝特别的日子',
  ],
  'Обсудить мероприятие': [
    'Discuss your event',
    'Veranstaltung besprechen',
    '咨询活动安排',
  ],
  'Праздник на берегу реки': [
    'Celebrate by the river',
    'Feiern am Fluss',
    '河畔庆典',
  ],
  'Доверьте RiverSide организацию важных событий вашей жизни. Мы поможем воплотить ваши идеи в жизнь, продумав детали и создав комфортные условия для праздника.': [
    'Trust RiverSide to help plan the important occasions in your life. We’ll bring your ideas to life, taking care of the details and creating a welcoming setting for your celebration.',
    'Vertrauen Sie RiverSide die Organisation Ihrer besonderen Anlässe an. Wir setzen Ihre Ideen um, kümmern uns um die Details und schaffen einen angenehmen Rahmen für Ihre Feier.',
    '把人生中的重要活动交给 RiverSide 筹办。我们会用心安排每一个细节，为庆典营造舒适的氛围，帮您实现心中的构想。',
  ],
  'Наша задача — освободить вас от организационных забот, чтобы вы могли наслаждаться каждым моментом.': [
    'We take care of the planning so you can enjoy every moment.',
    'Wir übernehmen die Organisation, damit Sie jeden Moment genießen können.',
    '我们为您打理筹备事宜，让您尽情享受每一刻。',
  ],
  'Как мы организуем ваше мероприятие': [
    'How we plan your event',
    'So planen wir Ihre Veranstaltung',
    '我们如何筹办您的活动',
  ],
  'Обсуждаем ваши идеи': [
    'Discuss your ideas',
    'Ihre Ideen besprechen',
    '沟通您的想法',
  ],
  'Определяем формат мероприятия, количество гостей и ваши пожелания.': [
    'Together we decide on the format, confirm the guest count and talk through your wishes.',
    'Gemeinsam klären wir das Format, die Gästezahl und Ihre Wünsche.',
    '我们一起确定活动形式、宾客人数，并了解您的具体想法。',
  ],
  'Продумываем меню': [
    'Plan the menu',
    'Das Menü planen',
    '拟定菜单',
  ],
  'Подбираем блюда и составляем предложение с учётом ваших предпочтений и бюджета.': [
    'We choose dishes and prepare a proposal based on your tastes and budget.',
    'Wir wählen die Gerichte aus und erstellen ein Angebot, das Ihrem Geschmack und Ihrem Budget entspricht.',
    '我们根据您的口味和预算挑选菜品，拟定菜单方案。',
  ],
  'Готовим пространство': [
    'Prepare the venue',
    'Den Saal vorbereiten',
    '布置场地',
  ],
  'Оформляем зал, продумываем рассадку и подготавливаем всё необходимое к встрече гостей.': [
    'We dress the room, plan the seating and have everything ready to welcome your guests.',
    'Wir gestalten den Saal, planen die Sitzordnung und bereiten alles für den Empfang Ihrer Gäste vor.',
    '我们布置宴会厅、安排座次，为迎接宾客做好准备。',
  ],
  'Банкетный комплекс RiverSide': [
    'RiverSide banquet venues',
    'Banketträume bei RiverSide',
    'RiverSide 宴会场地',
  ],
  'Узнать об аренде': [
    'Ask about venue hire',
    'Raummiete anfragen',
    '咨询场地租赁',
  ],
  'Площадки и события в RiverSide': [
    'Venues and events at RiverSide',
    'Veranstaltungsräume und Feiern bei RiverSide',
    'RiverSide 场地和活动',
  ],
  'Невеста с белым букетом в саду': [
    'Bride holding a white bouquet in the garden',
    'Braut mit weißem Blumenstrauß im Garten',
    '花园里手捧白色花束的新娘',
  ],
  'Жених и невеста обмениваются кольцами': [
    'Bride and groom exchanging rings',
    'Das Brautpaar tauscht die Ringe',
    '新郎和新娘交换戒指',
  ],
  'Свадебная церемония на террасе у реки': [
    'Wedding ceremony on the riverside terrace',
    'Trauung auf der Terrasse am Fluss',
    '河畔露台上的婚礼仪式',
  ],
  'Гостьи свадьбы на открытой террасе': [
    'Wedding guests on the outdoor terrace',
    'Hochzeitsgäste auf der offenen Terrasse',
    '户外露台上的婚礼宾客',
  ],
  'Гости с бенгальскими огнями на вечернем празднике': [
    'Guests with sparklers at an evening celebration',
    'Gäste mit Wunderkerzen bei einer Abendfeier',
    '晚间庆典上手持仙女棒的宾客',
  ],
  'Гости поднимают бокалы за свадебным столом': [
    'Guests raising their glasses at the wedding table',
    'Gäste stoßen am Hochzeitstisch an',
    '婚宴餐桌上举杯庆祝的宾客',
  ],
  'Столы с белыми скатертями в светлом банкетном зале': [
    'Tables with white linens in a light-filled banquet hall',
    'Tische mit weißen Tischdecken in einem hellen Bankettsaal',
    '明亮宴会厅内铺着白色桌布的餐桌',
  ],
  'Невесте укладывают волосы перед церемонией': [
    'The bride has her hair styled before the ceremony',
    'Die Braut wird vor der Trauung frisiert',
    '婚礼仪式前为新娘做发型',
  ],
  'Банкетный зал с круглыми столами и золотистым текстилем': [
    'Banquet hall with round tables and gold-toned linens',
    'Festsaal mit runden Tischen und goldfarbenen Tischdecken',
    '摆着圆桌和金色桌布的宴会厅',
  ],
  'Жених и невеста в банкетном зале, чёрно-белый кадр': [
    'Black-and-white photo of the bride and groom in the banquet hall',
    'Schwarz-Weiß-Foto des Brautpaars im Festsaal',
    '新郎和新娘在宴会厅的黑白照片',
  ],
  'Молодожёны у белой цветочной арки': [
    'Newlyweds beneath a white floral arch',
    'Brautpaar unter einem weißen Blumenbogen',
    '白色花拱下的新婚夫妇',
  ],
  'Пирамида из бокалов с шампанским на банкете': [
    'Champagne tower at a banquet',
    'Champagnerpyramide beim Bankett',
    '宴会上的香槟杯塔',
  ],
  'Молодожёны у арки из сухоцветов на берегу реки': [
    'Newlyweds by a dried-flower arch on the riverbank',
    'Brautpaar an einem Trockenblumenbogen am Flussufer',
    '新婚夫妇站在河畔的干花拱门旁',
  ],
  'Жених и невеста с букетом на фоне зелени': [
    'Bride and groom with a bouquet against a backdrop of greenery',
    'Brautpaar mit Brautstrauß vor grüner Kulisse',
    '绿植前手捧花束的新郎和新娘',
  ],
  'Праздничное оформление бассейна RiverSide оранжевыми шарами': [
    'RiverSide pool decorated with orange balloons for a celebration',
    'Für eine Feier mit orangefarbenen Ballons geschmückter RiverSide-Pool',
    '用橙色气球装饰的 RiverSide 泳池',
  ],
  'Молодожёны у ретроавтомобиля': [
    'Newlyweds beside a vintage car',
    'Brautpaar neben einem Oldtimer',
    '经典老爷车旁的新婚夫妇',
  ],
  'Сервировка праздничного стола': [
    'Table set for a celebration',
    'Festlich gedeckter Tisch',
    '庆典餐桌布置',
  ],
  'Фуршет с видом на реку': [
    'Buffet overlooking the river',
    'Buffet mit Flussblick',
    '可欣赏河景的冷餐会',
  ],
  'Вечерний свадебный банкет': [
    'Evening wedding banquet',
    'Hochzeitsbankett am Abend',
    '晚间婚宴',
  ],
  'Конференции и деловые встречи': [
    'Conferences and business meetings',
    'Konferenzen und Geschäftstreffen',
    '会议和商务活动',
  ],
  'Оборудованный зал вмещает до 90 участников в зависимости от рассадки. Подберём конфигурацию для конференции, презентации или делового завтрака.': [
    'The equipped hall seats up to 90 people, depending on the layout. We can arrange the room for a conference, presentation or business breakfast.',
    'Der ausgestattete Saal bietet je nach Bestuhlung Platz für bis zu 90 Personen. Wir richten den Raum für Ihre Konferenz, Präsentation oder Ihr Geschäftsfrühstück ein.',
    '设施齐全的会议厅最多可容纳 90 人，具体人数取决于座位布局。我们可为会议、演示或商务早餐安排合适的布局。',
  ],
  'Что мы можем организовать': [
    'What we can arrange',
    'Was wir für Sie organisieren',
    '我们可以为您安排',
  ],
  'Базовые условия бронирования банкета': [
    'Standard banquet booking terms',
    'Allgemeine Buchungsbedingungen für Bankette',
    '宴会预订基本条款',
  ],
  'В базовых условиях указаны минимальный заказ от 3 500 ₽ на гостя без фуршета, депозит от 120 000 ₽, предоплата 20 000 ₽ и пробковый сбор 500 ₽ с человека. Актуальную смету и условия выбранного пакета подтверждает менеджер.': [
    'The standard terms list a minimum order of RUB 3,500 per guest excluding a reception buffet, a deposit from RUB 120,000, an advance payment of RUB 20,000 and a corkage fee of RUB 500 per person. The manager will confirm the current quote and your package terms.',
    'Die Standardbedingungen sehen einen Mindestbestellwert ab 3.500 ₽ pro Gast ohne Empfangsbuffet, eine Kaution ab 120.000 ₽, eine Anzahlung von 20.000 ₽ und ein Korkgeld von 500 ₽ pro Person vor. Die Veranstaltungsleitung bestätigt das aktuelle Angebot und die Bedingungen des gewählten Pakets.',
    '基本条款规定，每位宾客最低消费为 3,500 卢布起，不含冷餐会。保证金 120,000 卢布起，预付款 20,000 卢布，开瓶费每人 500 卢布。请由宴会经理确认最新报价和所选套餐的条件。',
  ],
  'Посмотреть предложения': [
    'View offers',
    'Angebote ansehen',
    '查看优惠',
  ],
  'Предложения для мероприятий': [
    'Event offers',
    'Angebote für Veranstaltungen',
    '活动优惠',
  ],
  'Летний RiverSide': [
    'Summer at RiverSide',
    'Sommer bei RiverSide',
    'RiverSide 夏日体验',
  ],
  'Купание, летняя терраса и отдых на берегу реки.': [
    'Swimming, a summer terrace and a break by the river.',
    'Schwimmen, Sommerterrasse und Erholung am Fluss.',
    '游泳、夏季露台和河畔休闲。',
  ],
  'Выбрать даты': [
    'Choose a date',
    'Datum auswählen',
    '选择日期',
  ],
  'Дата посещения': [
    'Visit date',
    'Besuchsdatum',
    '到访日期',
  ],
  'Уточните наличие свободных шезлонгов на выбранную дату по телефону.': [
    'Call to check which sun loungers are available on your chosen date.',
    'Rufen Sie an, um nach freien Sonnenliegen für Ihren Wunschtermin zu fragen.',
    '请致电查询所选日期的躺椅余位。',
  ],
  'Пляж открыт летом. В бассейн допускаются гости от 18 лет. На входе нужно предъявить удостоверение личности.': [
    'The beach opens in summer. The pool is for guests aged 18 and over. Please show ID at the entrance.',
    'Der Strand ist im Sommer geöffnet. Zutritt zum Pool haben Gäste ab 18 Jahren. Am Eingang ist ein Ausweis vorzulegen.',
    '沙滩在夏季开放。泳池仅对年满 18 岁的访客开放，入场须出示身份证件。',
  ],
  'Дневной сеанс проходит при температуре от +21 °C, вечерний — от +18 °C. Сеансы проводятся в погоду без осадков и сильного ветра.': [
    'Daytime sessions take place from +21 °C, evening sessions from +18 °C. Sessions operate without precipitation or strong winds.',
    'Die Tagesbadezeit findet ab +21 °C statt, die Abendbadezeit ab +18 °C. Voraussetzung sind trockenes Wetter und kein starker Wind.',
    '日间场次在气温达到 21°C 时开放，晚间场次在气温达到 18°C 时开放。仅在无降水、无强风时开放。',
  ],
  'Правила посещения': [
    'Admission rules',
    'Besuchsregeln',
    '入场规定',
  ],
  'Сеансы бассейна': [
    'Pool sessions',
    'Badezeiten',
    '泳池开放场次',
  ],
  'С бронью шезлонга': [
    'With a sun lounger reservation',
    'Mit reservierter Sonnenliege',
    '含躺椅预订',
  ],
  'Дневной сеанс': [
    'Daytime session',
    'Tagesbadezeit',
    '日间场次',
  ],
  'за человека': [
    'per person',
    'pro Person',
    '每人',
  ],
  'Без брони шезлонга': [
    'No sun lounger reservation',
    'Ohne reservierte Sonnenliege',
    '无需预订躺椅',
  ],
  'Вечерние купания': [
    'Evening swimming',
    'Abendbadezeit',
    '晚间游泳',
  ],
  'Для гостей отеля посещение пляжа входит в стоимость проживания. Указанные цены действуют для остальных посетителей.': [
    'Beach admission is included in your hotel stay. The prices shown apply to other visitors.',
    'Für Hotelgäste ist der Strandzugang im Übernachtungspreis enthalten. Die angegebenen Preise gelten für andere Besucher.',
    '酒店住客的住宿费用已包含沙滩入场。所列价格适用于其他访客。',
  ],
  'Лето в RiverSide': [
    'Summer at RiverSide',
    'Sommer bei RiverSide',
    'RiverSide 的夏天',
  ],
  'Пляж RiverSide': [
    'RiverSide beach',
    'RiverSide-Strand',
    'RiverSide 沙滩',
  ],
  'Открытый бассейн': [
    'Outdoor pool',
    'Außenpool',
    '露天泳池',
  ],
  'Территория комплекса у реки': [
    'RiverSide grounds by the river',
    'RiverSide-Gelände am Fluss',
    '河畔园区',
  ],
  'Суворовская баня': [
    'Suvorov Bathhouse',
    'Suworow-Badehaus',
    '苏沃罗夫浴场',
  ],
  'На территории комплекса есть общественная и номерные бани. Программы и условия бронирования указаны на сайте Суворовской бани.': [
    'The grounds include a public bathhouse and private bathing suites. See the Suvorov Bathhouse website for programmes and booking terms.',
    'Auf dem Gelände gibt es ein öffentliches Badehaus und private Baderäume. Programme und Buchungsbedingungen finden Sie auf der Website des Suworow-Badehauses.',
    '园区内设有公共浴场和私享浴室。项目和预订条件请见苏沃罗夫浴场网站。',
  ],
  'Сезонные и архивные предложения': [
    'Seasonal and past offers',
    'Saisonale und frühere Angebote',
    '季节性优惠和往期优惠',
  ],
  'Любой праздник за 99 000 ₽': [
    'Any celebration for RUB 99,000',
    'Jede Feier für 99.000 ₽',
    '99,000 卢布庆典套餐',
  ],
  'Архивное предложение для мероприятий до 20 гостей действовало в феврале и марте 2026 года. В пакет входили меню, напитки и обслуживание.': [
    'This past offer covered events for up to 20 guests in February and March 2026. The package included a menu, drinks and service.',
    'Dieses frühere Angebot galt im Februar und März 2026 für Feiern mit bis zu 20 Gästen. Das Paket umfasste Menü, Getränke und Service.',
    '此往期优惠于 2026 年 2 月和 3 月有效，适用于最多 20 位宾客的活动。套餐包含菜单、饮品和服务。',
  ],
  'Узнать подробности': [
    'Ask for details',
    'Details anfragen',
    '咨询详情',
  ],
  'Программа и стоимость': [
    'Programme and pricing',
    'Programm und Preise',
    '活动安排及价格',
  ],
  'Гостиница и отдых на берегу реки в Калининграде.': [
    'A riverside hotel and getaway in Kaliningrad.',
    'Hotel und Erholung am Fluss in Kaliningrad.',
    '在加里宁格勒河畔住宿和休闲。',
  ],
  'Рядом с городом, на берегу реки': [
    'By the river, close to the city',
    'Am Fluss, nah an der Stadt',
    '河畔度假，近在城边',
  ],
  'В 10 минутах езды от центра Калининграда расположены отель, банный комплекс, банкетные площадки и летний пляж с открытыми бассейнами.': [
    'The hotel, bathhouses, banquet venues and summer beach with outdoor pools are a 10-minute drive from central Kaliningrad.',
    'Hotel, Badehäuser, Banketträume und Sommerstrand mit Außenpools liegen zehn Autominuten vom Zentrum Kaliningrads entfernt.',
    '距加里宁格勒市中心约 10 分钟车程的园区内，设有酒店、浴场、宴会场地和配备露天泳池的夏季沙滩。',
  ],
  'Для гостей предусмотрена бесплатная парковка на территории комплекса.': [
    'Guests can park on the grounds free of charge.',
    'Für Gäste stehen kostenlose Parkplätze auf dem Gelände zur Verfügung.',
    '宾客可在园区内免费停车。',
  ],
  'Карта территории': [
    'Map of the grounds',
    'Geländeplan',
    '园区地图',
  ],
  'Территория и пространства': [
    'Grounds and venues',
    'Gelände und Räumlichkeiten',
    '园区与场地',
  ],
  'Территория RiverSide': [
    'RiverSide grounds',
    'RiverSide-Gelände',
    'RiverSide 园区',
  ],
  'Отель': [
    'Hotel',
    'Hotel',
    '酒店',
  ],
  'Банкетный комплекс': [
    'Banquet venues',
    'Banketträume',
    '宴会区',
  ],
  'Пляж': [
    'Beach',
    'Strand',
    '沙滩',
  ],
  'Мероприятия': [
    'Events',
    'Veranstaltungen',
    '活动',
  ],
  'Территория': [
    'Grounds',
    'Anlage',
    '园区',
  ],
  'Питание': [
    'Dining',
    'Gastronomie',
    '餐饮',
  ],
  'Калининград': [
    'Kaliningrad',
    'Kaliningrad',
    '加里宁格勒',
  ],
  'Ялтинская улица, 20А': [
    '20A Yaltinskaya Street',
    'Jaltinskaja-Straße 20A',
    '雅尔塔街 20A 号',
  ],
  'В 10 минутах езды от центра города. На территории комплекса есть бесплатная парковка.': [
    'The city centre is a 10-minute drive away. Free parking is available on the grounds.',
    'Das Stadtzentrum ist zehn Autominuten entfernt. Auf dem Gelände stehen kostenlose Parkplätze zur Verfügung.',
    '开车至市中心约 10 分钟。园区内设有免费停车场。',
  ],
  'Реестровая запись гостиницы: С392026022945': [
    'Hotel registration number: С392026022945',
    'Hotelregisternummer: С392026022945',
    '酒店登记编号：С392026022945',
  ],
  'Открыть на Яндекс Картах': [
    'Open in Yandex Maps',
    'In Yandex Maps öffnen',
    '在 Yandex 地图上查看',
  ],
  'Комплекс и мероприятия': [
    'Resort and events',
    'Anlage und Veranstaltungen',
    '园区与活动',
  ],
  'Банный комплекс': [
    'Bathhouse',
    'Badehaus',
    '浴场',
  ],
  'Электронная почта': [
    'Email',
    'E-Mail',
    '电子邮件',
  ],
  'Территория комплекса RiverSide на берегу реки': [
    'RiverSide grounds on the riverbank',
    'RiverSide-Gelände am Flussufer',
    '位于河畔的 RiverSide 园区',
  ],
  'Расположение RiverSide на Яндекс Картах': [
    'RiverSide location on Yandex Maps',
    'Standort von RiverSide auf Yandex Maps',
    'RiverSide 在 Yandex 地图上的位置',
  ],
  'Уточнить условия': [
    'Ask about the terms',
    'Bedingungen erfragen',
    '咨询条款',
  ],
  'Способы оплаты': [
    'Payment methods',
    'Zahlungsarten',
    '付款方式',
  ],
  'Как оформить заказ': [
    'How to place an order',
    'So geben Sie eine Bestellung auf',
    '如何下单',
  ],
  'Специальное предложение для жителей Калининграда и Калининградской области — «Релакс».': [
    'The Kaliningrad break is a special offer for residents of Kaliningrad and the surrounding region.',
    'Die Auszeit in Kaliningrad ist ein Sonderangebot für Einwohner von Kaliningrad und der Region.',
    '加里宁格勒休闲套餐是面向加里宁格勒市及该州居民的特别优惠。',
  ],
  'Идеальный повод устроить себе мини-отпуск рядом:': [
    'A short break close to home is a chance to:',
    'Eine kurze Auszeit in der Nähe bietet Gelegenheit:',
    '在家门口享受一段短假，可以：',
  ],
  'сменить обстановку': [
    'enjoy a change of scenery',
    'für einen Tapetenwechsel',
    '换个环境',
  ],
  'восстановить силы': [
    'recharge',
    'um neue Kraft zu tanken',
    '恢复精力',
  ],
  'насладиться полноценным отдыхом': [
    'take time to relax',
    'für ausgiebige Erholung',
    '好好休息',
  ],
  'Помните кассеты, яркие наряды, музыку на всю квартиру и ощущение, что впереди обязательно случится что-то хорошее?': [
    'Remember cassette tapes, bright outfits, music filling the flat and the feeling that something good was just around the corner?',
    'Erinnern Sie sich an Kassetten, bunte Outfits, Musik in der ganzen Wohnung und das Gefühl, dass gleich etwas Gutes passieren würde?',
    '还记得磁带、亮眼的服装、响彻房间的音乐，以及对美好未来的期待吗？',
  ],
  'В эту новогоднюю ночь в RiverSide возвращаемся в любимые 90-е — с хитами того времени, атмосферой праздника, яркими образами и весельем до самого утра.': [
    'This New Year’s Eve, RiverSide is going back to the 1990s with the hits of the era, colourful outfits and celebrations until morning.',
    'An Silvester geht es bei RiverSide zurück in die 90er-Jahre: mit den Hits von damals, bunten Outfits und einer Feier bis in den Morgen.',
    '这个跨年夜，RiverSide 带您重回九十年代。重温当年的流行音乐，穿上亮眼服装，一起庆祝到天亮。',
  ],
  'Вас ждут праздничная программа, танцы, сюрпризы и та самая атмосфера, которую хочется прожить ещё раз.': [
    'Look forward to a festive programme, dancing, surprises and a night worth reliving.',
    'Freuen Sie sich auf ein Festprogramm, Tanz, Überraschungen und eine Nacht, an die Sie gern zurückdenken.',
    '精彩的节日节目、舞会和惊喜等着您，让您尽情回味那个年代。',
  ],
  'Самый важный день хочется прожить без спешки и лишних забот.': [
    'Take your time and enjoy your wedding day without unnecessary worries.',
    'Genießen Sie Ihren Hochzeitstag ohne Eile und unnötige Sorgen.',
    '婚礼是重要的一天。放慢节奏，从容地享受每一个时刻。',
  ],
  'Мы собрали для вас идеальный свадебный формат — всё в одном месте и по выгодной цене.': [
    'We’ve put together a wedding package with everything in one place at an attractive price.',
    'Wir haben ein Hochzeitspaket zusammengestellt, das alles an einem Ort zu einem attraktiven Preis vereint.',
    '我们准备了一站式婚礼套餐，让您在同一处场地以实惠的价格举办婚礼。',
  ],
  'В свадебный пакет входит:': [
    'The wedding package includes:',
    'Das Hochzeitspaket umfasst:',
    '婚礼套餐包括：',
  ],
  'номер в отеле для молодожёнов': [
    'a hotel room for the newlyweds',
    'ein Hotelzimmer für das Brautpaar',
    '新人酒店客房',
  ],
  'торжество в банкетном комплексе RiverSide *предложение действует при условии предварительного бронирования от 25 персон.': [
    'a celebration at the RiverSide banquet venue. The offer requires advance booking for at least 25 people.',
    'eine Feier im RiverSide-Bankettbereich. Das Angebot gilt bei Vorausbuchung für mindestens 25 Personen.',
    'RiverSide 宴会区庆典。优惠须提前预订，25 位宾客起订。',
  ],
  'В банкетном комплексе RiverSide условия, от которых сложно отказаться. Специальное предложение:': [
    'Special offer for celebrations at the RiverSide banquet venue:',
    'Sonderangebot für Feiern im RiverSide-Bankettbereich:',
    'RiverSide 宴会区庆祝活动特别优惠：',
  ],
  '— До 40 человек — 6 000 ₽ на гостя — От 40 человек — 5 000 ₽ на гостя': [
    'Up to 40 people: RUB 6,000 per guest. From 40 people: RUB 5,000 per guest.',
    'Bis 40 Personen: 6.000 ₽ pro Gast. Ab 40 Personen: 5.000 ₽ pro Gast.',
    '最多 40 人：每位宾客 6,000 卢布。40 人起：每位宾客 5,000 卢布。',
  ],
  'И самое приятное — вы не платите аренду за зал. Вообще.': [
    'There is no charge for venue hire.',
    'Für die Raummiete fallen keine Kosten an.',
    '无需支付宴会厅租金。',
  ],
  'В указанную сумму уже всё включено: банкетное меню, обслуживание, зал, атмосфера и сервис': [
    'The price includes the banquet menu, service and venue.',
    'Im Preis sind Bankettmenü, Service und Veranstaltungsraum enthalten.',
    '价格已包含宴会菜单、服务和场地。',
  ],
  'Никаких скрытых доплат — только прозрачные условия и готовое решение для вашего праздника.': [
    'Clear terms and a complete package for your celebration, with no hidden fees.',
    'Klare Bedingungen und ein Komplettpaket für Ihre Feier ohne versteckte Zusatzkosten.',
    '费用透明，无隐藏附加费，提供完整的庆典方案。',
  ],
};

export function secondaryText(locale: Locale) {
  return (value: string) => locale === 'ru' ? value : copy[value]?.[translationIndex[locale]] ?? value;
}
