import type { Locale } from '@/lib/locales'

export const contactCopy = {
  ru: {
    title: 'Написать нам', email: 'Электронная почта', message: 'Сообщение',
    topic: 'Тема обращения', selectTopic: 'Выберите тему',
    submit: 'Отправить сообщение', compose: 'Открыть письмо',
    offline: 'Откроем письмо с вашим сообщением в почтовом приложении.',
    composed: 'Проверьте письмо в почтовом приложении и отправьте его.',
    success: 'Сообщение отправлено. Мы ответим по электронной почте.',
    invalid: 'Проверьте имя, электронную почту, тему, сообщение и оба согласия.',
    deliveryError: 'Не удалось отправить сообщение. Повторите попытку или напишите нам по электронной почте.',
  },
  en: {
    title: 'Send us a message', email: 'Email', message: 'Message',
    topic: 'Topic', selectTopic: 'Choose a topic',
    submit: 'Send message', compose: 'Open email draft',
    offline: 'Your message will open as a draft in your email app.',
    composed: 'Review the draft in your email app and send it.',
    success: 'Your message has been sent. We’ll reply by email.',
    invalid: 'Check your name, email address, topic, message and both consent boxes.',
    deliveryError: 'We could not send your message. Try again or contact us by email.',
  },
  de: {
    title: 'Schreiben Sie uns', email: 'E-Mail', message: 'Nachricht',
    topic: 'Thema', selectTopic: 'Thema auswählen',
    submit: 'Nachricht senden', compose: 'E-Mail-Entwurf öffnen',
    offline: 'Ihre Nachricht wird als Entwurf in Ihrer E-Mail-App geöffnet.',
    composed: 'Prüfen Sie den Entwurf in Ihrer E-Mail-App und senden Sie ihn ab.',
    success: 'Ihre Nachricht wurde gesendet. Wir antworten Ihnen per E-Mail.',
    invalid: 'Prüfen Sie Ihren Namen, Ihre E-Mail-Adresse, das Thema, Ihre Nachricht und beide Kontrollkästchen.',
    deliveryError: 'Ihre Nachricht konnte nicht gesendet werden. Versuchen Sie es erneut oder schreiben Sie uns per E-Mail.',
  },
  zh: {
    title: '给我们留言', email: '电子邮箱', message: '留言内容',
    topic: '咨询主题', selectTopic: '请选择主题',
    submit: '发送留言', compose: '打开邮件草稿',
    offline: '留言将以草稿形式在您的邮件应用中打开。',
    composed: '请在邮件应用中检查草稿并发送。',
    success: '留言已发送。我们将通过电子邮件回复。',
    invalid: '请检查姓名、电子邮箱、咨询主题、留言内容和两个同意选项。',
    deliveryError: '无法发送留言。请重试或通过电子邮件联系我们。',
  },
} satisfies Record<Locale, Record<string, string>>
