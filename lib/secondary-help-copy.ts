import type { Locale } from './locales';

const payment = 'sposoby-oplaty';
const ordering = 'kak-oformit-zakaz';

const copy: Record<Exclude<Locale, 'ru'>, Record<string, string[]>> = {
  en: {
    [payment]: [
      'The beach demo lets you try a simulated payment. The amount is illustrative. No money is charged and no receipt or booking confirmation is sent by email.',
      'Call the beach reception to confirm the price for your visit and arrange a reservation.',
    ],
    [ordering]: [
      'To reserve a real sun lounger, call the beach reception.',
      'To try the demo, open the beach page and choose an available summer date. Select your loungers, review the total and start the 10-minute demo hold. You can cancel the hold or complete the simulated payment before the timer expires.',
    ],
  },
  de: {
    [payment]: [
      'Im Demo-Liegenplan können Sie eine Zahlung ausprobieren. Der Betrag dient als Beispiel. Es wird kein Geld abgebucht. Sie erhalten weder einen Beleg noch eine Buchungsbestätigung per E-Mail.',
      'Den Preis für Ihren Besuch und eine verbindliche Reservierung klären Sie telefonisch mit dem Strandteam.',
    ],
    [ordering]: [
      'Für eine verbindliche Liegenreservierung rufen Sie bitte das Strandteam an.',
      'Öffnen Sie für die Demo die Strandseite und wählen Sie einen verfügbaren Sommertermin. Wählen Sie Liegen aus, prüfen Sie den Betrag und starten Sie die zehnminütige Testreservierung. Bis zum Ablauf können Sie sie stornieren oder die simulierte Zahlung abschließen.',
    ],
  },
  zh: {
    [payment]: [
      '躺椅分布图提供模拟付款体验。显示的金额仅作示例，不会扣款，也不会通过电子邮件发送收据或预订确认。',
      '请致电海滩服务台确认到访当天的价格并办理实际预订。',
    ],
    [ordering]: [
      '如需预订真实的海滩躺椅，请致电海滩服务台。',
      '如需体验演示，请打开海滩页面，选择可用的夏季日期和躺椅。核对总额后，启动 10 分钟的模拟预留。在倒计时结束前，您可以取消或完成模拟付款。',
    ],
  },
};

export function localizedHelpBody(slug: string, locale: Locale, original: string[]) {
  return locale === 'ru' ? original : copy[locale][slug] ?? original;
}
