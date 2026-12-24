import type { Locale } from '@/lib/locales';

export const bookingCopy = {
  ru: {
    rooms: 'К выбору номера', room: 'Вернуться к номеру',
    open: 'Перейти к бронированию в TravelLine', support: 'Помощь с бронированием',
    metaTitle: 'Бронирование отеля RiverSide в Калининграде',
    metaDescription: 'Проверьте доступные номера и тарифы отеля RiverSide на берегу реки в Калининграде. Выберите даты и забронируйте напрямую через TravelLine.',
    hotel: 'Отель RiverSide',
    title: 'Бронирование номеров',
    description: 'Выберите даты отдыха, чтобы увидеть свободные номера и актуальные тарифы.',
  },
  en: {
    rooms: 'Browse rooms', room: 'Back to room details',
    open: 'Continue to TravelLine to book', support: 'Booking assistance',
    metaTitle: 'Book RiverSide Hotel in Kaliningrad',
    metaDescription: 'Check room availability and rates at RiverSide Hotel on the river in Kaliningrad. Choose your dates and book directly through TravelLine.',
    hotel: 'RiverSide Hotel',
    title: 'Book a room',
    description: 'Choose your travel dates to see available rooms and current rates.',
  },
  de: {
    rooms: 'Zur Zimmerauswahl', room: 'Zurück zum Zimmer',
    open: 'Zur Buchung bei TravelLine', support: 'Hilfe bei der Buchung',
    metaTitle: 'Hotel RiverSide in Kaliningrad buchen',
    metaDescription: 'Prüfen Sie freie Zimmer und Tarife im Hotel RiverSide am Fluss in Kaliningrad. Wählen Sie Ihre Reisedaten und buchen Sie direkt über TravelLine.',
    hotel: 'Hotel RiverSide',
    title: 'Zimmer buchen',
    description: 'Wählen Sie Ihre Reisedaten, um freie Zimmer und aktuelle Tarife zu sehen.',
  },
  zh: {
    rooms: '查看所有客房', room: '返回客房详情',
    open: '前往 TravelLine 预订', support: '预订咨询',
    metaTitle: '预订加里宁格勒 RiverSide 酒店',
    metaDescription: '查询加里宁格勒河畔 RiverSide 酒店的空房和房价。选择入住日期，通过 TravelLine 直接预订。',
    hotel: 'RiverSide 酒店',
    title: '预订客房',
    description: '请选择入住和退房日期，查看可预订的客房及最新房价。',
  },
} satisfies Record<Locale, { metaTitle: string; metaDescription: string; hotel: string; title: string; description: string; open: string; support: string; rooms: string; room: string }>
