import { LanguageCode } from '../types';

export const PAYMENT_PHONE = '+996 555 207 292';
export const PAYMENT_QR_URL = '/payment/mbank-qr.png';

export interface PaymentBundle {
  title: string;
  amount: string;
  scanHint: string;
  orderNote: string;
  download: string;
  orPhone: string;
  copy: string;
  copied: string;
  sendReceipt: string;
}

export const PAYMENT: Record<LanguageCode, PaymentBundle> = {
  ru: {
    title: 'Оплата через MBank',
    amount: 'Сумма к оплате',
    scanHint:
      'Отсканируйте QR-код в приложении MBank или любого банка с ELQR. С телефона: скачайте QR и выберите его из галереи в приложении банка.',
    orderNote: 'В комментарии к платежу укажите номер заказа',
    download: 'Скачать QR',
    orPhone: 'Или переведите по номеру телефона',
    copy: 'Копировать',
    copied: 'Скопировано',
    sendReceipt: 'Отправить чек в WhatsApp',
  },
  ky: {
    title: 'MBank аркылуу төлөө',
    amount: 'Төлөнө турган сумма',
    scanHint:
      'QR-кодду MBank же ELQR колдогон каалаган банктын тиркемесинде сканерлеңиз. Телефондон: QRды жүктөп алып, банк тиркемесинде галереядан тандаңыз.',
    orderNote: 'Төлөмдүн комментарийинде буйрутманын номерин жазыңыз',
    download: 'QRды жүктөп алуу',
    orPhone: 'Же телефон номери аркылуу которуңуз',
    copy: 'Көчүрүү',
    copied: 'Көчүрүлдү',
    sendReceipt: 'Чекти WhatsApp аркылуу жөнөтүү',
  },
  tr: {
    title: 'MBank ile ödeme',
    amount: 'Ödenecek tutar',
    scanHint:
      'QR kodu MBank veya ELQR destekleyen herhangi bir banka uygulamasıyla tarayın. Telefondan: QR’ı indirin ve banka uygulamasında galeriden seçin.',
    orderNote: 'Ödeme açıklamasına sipariş numarasını yazın',
    download: 'QR’ı indir',
    orPhone: 'Veya telefon numarasına havale yapın',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    sendReceipt: 'Dekontu WhatsApp ile gönder',
  },
  kk: {
    title: 'MBank арқылы төлеу',
    amount: 'Төленетін сома',
    scanHint:
      'QR-кодты MBank немесе ELQR қолдайтын кез келген банк қосымшасында сканерлеңіз. Телефоннан: QR-ды жүктеп алып, банк қосымшасында галереядан таңдаңыз.',
    orderNote: 'Төлем түсініктемесінде тапсырыс нөмірін көрсетіңіз',
    download: 'QR-ды жүктеу',
    orPhone: 'Немесе телефон нөмірі арқылы аударыңыз',
    copy: 'Көшіру',
    copied: 'Көшірілді',
    sendReceipt: 'Чекті WhatsApp арқылы жіберу',
  },
  uz: {
    title: 'MBank orqali to‘lov',
    amount: 'To‘lov summasi',
    scanHint:
      'QR-kodni MBank yoki ELQR qo‘llab-quvvatlaydigan istalgan bank ilovasida skanerlang. Telefondan: QR-ni yuklab oling va bank ilovasida galereyadan tanlang.',
    orderNote: 'To‘lov izohida buyurtma raqamini ko‘rsating',
    download: 'QR-ni yuklab olish',
    orPhone: 'Yoki telefon raqami orqali o‘tkazing',
    copy: 'Nusxalash',
    copied: 'Nusxalandi',
    sendReceipt: 'Chekni WhatsApp orqali yuborish',
  },
};
