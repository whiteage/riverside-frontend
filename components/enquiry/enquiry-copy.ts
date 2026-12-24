import type { Locale } from '@/lib/locales'

type EnquiryCopy = {
  title: string
  description: string
  offline: string
  noScript: string
  name: string
  phone: string
  event: string
  selectEvent: string
  callback: string
  consentPrefix: string
  consentLink: string
  policyPrefix: string
  policyLink: string
  pending: string
  submit: string
  success: string
  deliveryError: string
  eventOptions?: Record<string, string>
  callbackOptions?: Record<string, string>
  errors?: Partial<Record<number, string>>
}

export const enquiryCopy: Record<Locale, EnquiryCopy> = {
  ru: {
    title: 'Расскажите нам о своём празднике',
    description: 'Банкетный менеджер поможет выбрать пространство и обсудить детали.',
    offline: 'По вопросам бронирования позвоните банкетному менеджеру.',
    noScript: 'Для онлайн-заявки включите JavaScript или свяжитесь с менеджером по телефону.',
    name: 'Имя',
    phone: 'Телефон',
    event: 'Тип мероприятия',
    selectEvent: 'Выберите событие',
    callback: 'Время для звонка',
    consentPrefix: 'Согласен на',
    consentLink: 'обработку персональных данных',
    policyPrefix: 'Ознакомлен с',
    policyLink: 'политикой обработки персональных данных',
    pending: 'Отправляем…',
    submit: 'Связаться с менеджером',
    success: 'Заявка отправлена. Банкетный менеджер свяжется с вами по указанному телефону.',
    deliveryError: 'Не удалось отправить заявку. Повторите попытку или позвоните банкетному менеджеру.',
  },
  en: {
    title: 'Tell us about your celebration',
    description: 'Our events coordinator will help you choose a venue and plan the details.',
    offline: 'Call our events coordinator to discuss your event.',
    noScript: 'Enable JavaScript to send an online enquiry or call our events coordinator.',
    name: 'Name',
    phone: 'Phone',
    event: 'Event type',
    selectEvent: 'Choose an event type',
    callback: 'Preferred callback time',
    consentPrefix: 'I consent to the',
    consentLink: 'processing of my personal data',
    policyPrefix: 'I have read the',
    policyLink: 'personal data processing policy',
    pending: 'Sending…',
    submit: 'Contact the coordinator',
    success: 'Your enquiry has been sent. Our events coordinator will call you on the number you provided.',
    deliveryError: 'We could not send your enquiry. Please try again or call our events coordinator.',
    eventOptions: {
      'Новый год': 'New Year celebration',
      'Свадьба': 'Wedding',
      'Банкет': 'Banquet',
      'Корпоративное мероприятие': 'Corporate event',
      'День рождения': 'Birthday',
      'Выпускной': 'Graduation party',
      'Другое': 'Other',
    },
    callbackOptions: {
      'Как можно быстрее': 'As soon as possible',
      'С 10:00 до 12:00': '10:00–12:00',
      'С 12:00 до 14:00': '12:00–14:00',
      'С 14:00 до 16:00': '14:00–16:00',
      'С 16:00 до 18:00': '16:00–18:00',
      'С 18:00 до 20:00': '18:00–20:00',
    },
    errors: {
      400: 'Check your name, phone number, event type and both consent boxes.',
      403: 'Please send your enquiry from the RiverSide website.',
      413: 'The request is too large.',
      415: 'The request format is unsupported.',
      429: 'Please try again later or call our events coordinator.',
      503: 'Online enquiries are unavailable. Please call our events coordinator.',
    },
  },
  de: {
    title: 'Erzählen Sie uns von Ihrer Feier',
    description: 'Unser Veranstaltungsteam hilft Ihnen bei der Wahl des passenden Raums und bei der Planung.',
    offline: 'Rufen Sie unser Veranstaltungsteam an, um Ihre Veranstaltung zu besprechen.',
    noScript: 'Aktivieren Sie JavaScript für eine Online-Anfrage oder rufen Sie unser Veranstaltungsteam an.',
    name: 'Name',
    phone: 'Telefon',
    event: 'Art der Veranstaltung',
    selectEvent: 'Veranstaltungsart auswählen',
    callback: 'Bevorzugte Rückrufzeit',
    consentPrefix: 'Ich erteile meine Einwilligung in die',
    consentLink: 'Verarbeitung meiner personenbezogenen Daten',
    policyPrefix: 'Ich bestätige die Kenntnisnahme der',
    policyLink: 'Richtlinie zur Verarbeitung personenbezogener Daten',
    pending: 'Wird gesendet…',
    submit: 'Kontakt aufnehmen',
    success: 'Ihre Anfrage wurde gesendet. Unser Veranstaltungsteam ruft Sie unter der angegebenen Nummer an.',
    deliveryError: 'Ihre Anfrage konnte nicht gesendet werden. Versuchen Sie es erneut oder rufen Sie unser Veranstaltungsteam an.',
    eventOptions: {
      'Новый год': 'Neujahrsfeier',
      'Свадьба': 'Hochzeit',
      'Банкет': 'Bankett',
      'Корпоративное мероприятие': 'Firmenveranstaltung',
      'День рождения': 'Geburtstag',
      'Выпускной': 'Abschlussfeier',
      'Другое': 'Sonstiges',
    },
    callbackOptions: {
      'Как можно быстрее': 'So bald wie möglich',
      'С 10:00 до 12:00': '10:00–12:00 Uhr',
      'С 12:00 до 14:00': '12:00–14:00 Uhr',
      'С 14:00 до 16:00': '14:00–16:00 Uhr',
      'С 16:00 до 18:00': '16:00–18:00 Uhr',
      'С 18:00 до 20:00': '18:00–20:00 Uhr',
    },
    errors: {
      400: 'Prüfen Sie Ihren Namen, Ihre Telefonnummer, die Veranstaltungsart und beide Kontrollkästchen.',
      403: 'Senden Sie Ihre Anfrage bitte über die Website von RiverSide.',
      413: 'Die Anfrage ist zu groß.',
      415: 'Das Anfrageformat wird nicht unterstützt.',
      429: 'Versuchen Sie es später erneut oder rufen Sie unser Veranstaltungsteam an.',
      503: 'Online-Anfragen sind derzeit nicht verfügbar. Bitte rufen Sie unser Veranstaltungsteam an.',
    },
  },
  zh: {
    title: '告诉我们您的活动计划',
    description: '宴会经理将帮助您选择场地并商定活动细节。',
    offline: '如需商议活动安排，请致电宴会经理。',
    noScript: '如需在线提交咨询，请启用 JavaScript，或致电宴会经理。',
    name: '姓名',
    phone: '电话号码',
    event: '活动类型',
    selectEvent: '请选择活动类型',
    callback: '方便接听电话的时间',
    consentPrefix: '我同意',
    consentLink: '处理我的个人数据',
    policyPrefix: '我已阅读',
    policyLink: '个人数据处理政策',
    pending: '正在发送…',
    submit: '联系活动经理',
    success: '咨询已发送。宴会经理将拨打您提供的电话号码与您联系。',
    deliveryError: '未能发送咨询。请重试或致电宴会经理。',
    eventOptions: {
      'Новый год': '新年庆典',
      'Свадьба': '婚礼',
      'Банкет': '宴会',
      'Корпоративное мероприятие': '企业活动',
      'День рождения': '生日聚会',
      'Выпускной': '毕业庆典',
      'Другое': '其他',
    },
    callbackOptions: {
      'Как можно быстрее': '尽快联系',
      'С 10:00 до 12:00': '10:00–12:00',
      'С 12:00 до 14:00': '12:00–14:00',
      'С 14:00 до 16:00': '14:00–16:00',
      'С 16:00 до 18:00': '16:00–18:00',
      'С 18:00 до 20:00': '18:00–20:00',
    },
    errors: {
      400: '请检查姓名、电话号码、活动类型，并确认已勾选两项同意框。',
      403: '请通过 RiverSide 网站发送咨询。',
      413: '请求内容过大。',
      415: '不支持此请求格式。',
      429: '请稍后重试，或致电宴会经理。',
      503: '暂时无法在线提交咨询。请致电宴会经理。',
    },
  },
}
