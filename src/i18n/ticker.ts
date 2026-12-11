import { LanguageCode } from '../types';

export interface TickerBundle {
  features: string[];
  weatherIn: string;
  weatherLoading: string;
  weatherUnavailable: string;
  // WMO weather code groups, see weatherGroup() in NewsTicker.
  conditions: {
    clear: string;
    partly: string;
    cloudy: string;
    fog: string;
    drizzle: string;
    rain: string;
    snow: string;
    storm: string;
  };
  wind: string;
  windUnit: string;
}

export const TICKER: Record<LanguageCode, TickerBundle> = {
  ru: {
    features: [
      'Кислородная косметика — запатентованная технология Faberlic',
      'Собственное производство и контроль качества',
      'Новый каталог каждые 3 недели',
      'Уход за лицом и телом, декоративная косметика',
      'Парфюмерия для женщин и мужчин',
      'Здоровье: БАДы и функциональное питание',
      'Одежда, обувь и аксессуары',
      'Товары для дома и бытовая химия',
      'Скидки для зарегистрированных покупателей',
      'Бизнес с Faberlic: доход, карьера и обучение',
      'Онлайн-заказ и доставка',
      'Бесплатная консультация по подбору средств',
    ],
    weatherIn: 'Погода в Бишкеке',
    weatherLoading: 'загрузка…',
    weatherUnavailable: 'нет данных',
    conditions: {
      clear: 'ясно',
      partly: 'переменная облачность',
      cloudy: 'пасмурно',
      fog: 'туман',
      drizzle: 'морось',
      rain: 'дождь',
      snow: 'снег',
      storm: 'гроза',
    },
    wind: 'ветер',
    windUnit: 'м/с',
  },
  ky: {
    features: [
      'Кычкылтектүү косметика — Faberlicтин патенттелген технологиясы',
      'Өз өндүрүшү жана сапатты көзөмөлдөө',
      'Ар 3 жумада жаңы каталог',
      'Бет жана дене күтүмү, декоративдик косметика',
      'Аялдар жана эркектер үчүн атыр',
      'Ден соолук: БАДдар жана функционалдык тамак-аш',
      'Кийим, бут кийим жана аксессуарлар',
      'Үй буюмдары жана тиричилик химиясы',
      'Катталган сатып алуучуларга арзандатуулар',
      'Faberlic менен бизнес: киреше, карьера жана окутуу',
      'Онлайн буйрутма жана жеткирүү',
      'Каражат тандоо боюнча акысыз кеңеш',
    ],
    weatherIn: 'Бишкектеги аба ырайы',
    weatherLoading: 'жүктөлүүдө…',
    weatherUnavailable: 'маалымат жок',
    conditions: {
      clear: 'ачык',
      partly: 'өзгөрүлмө булуттуу',
      cloudy: 'булуттуу',
      fog: 'туман',
      drizzle: 'майда жаан',
      rain: 'жаан',
      snow: 'кар',
      storm: 'чагылган',
    },
    wind: 'шамал',
    windUnit: 'м/с',
  },
  tr: {
    features: [
      'Oksijenli kozmetik — Faberlic’in patentli teknolojisi',
      'Kendi üretimi ve kalite kontrolü',
      'Her 3 haftada yeni katalog',
      'Yüz ve vücut bakımı, makyaj ürünleri',
      'Kadın ve erkek parfümleri',
      'Sağlık: gıda takviyeleri ve fonksiyonel beslenme',
      'Giyim, ayakkabı ve aksesuarlar',
      'Ev ürünleri ve temizlik ürünleri',
      'Kayıtlı müşterilere özel indirimler',
      'Faberlic ile iş: gelir, kariyer ve eğitim',
      'Online sipariş ve teslimat',
      'Ürün seçiminde ücretsiz danışmanlık',
    ],
    weatherIn: 'Bişkek’te hava',
    weatherLoading: 'yükleniyor…',
    weatherUnavailable: 'veri yok',
    conditions: {
      clear: 'açık',
      partly: 'parçalı bulutlu',
      cloudy: 'kapalı',
      fog: 'sisli',
      drizzle: 'çiseleme',
      rain: 'yağmurlu',
      snow: 'karlı',
      storm: 'fırtınalı',
    },
    wind: 'rüzgâr',
    windUnit: 'm/s',
  },
  kk: {
    features: [
      'Оттекті косметика — Faberlic-тің патенттелген технологиясы',
      'Өз өндірісі және сапа бақылауы',
      'Әр 3 аптада жаңа каталог',
      'Бет пен дене күтімі, сәндік косметика',
      'Әйелдер мен ерлерге арналған парфюмерия',
      'Денсаулық: ББҚ және функционалды тағам',
      'Киім, аяқ киім және аксессуарлар',
      'Үйге арналған тауарлар мен тұрмыстық химия',
      'Тіркелген сатып алушыларға жеңілдіктер',
      'Faberlic-пен бизнес: табыс, мансап және оқыту',
      'Онлайн тапсырыс және жеткізу',
      'Өнім таңдау бойынша тегін кеңес',
    ],
    weatherIn: 'Бішкектегі ауа райы',
    weatherLoading: 'жүктелуде…',
    weatherUnavailable: 'дерек жоқ',
    conditions: {
      clear: 'ашық',
      partly: 'ауыспалы бұлтты',
      cloudy: 'бұлтты',
      fog: 'тұман',
      drizzle: 'сіркіреме жаңбыр',
      rain: 'жаңбыр',
      snow: 'қар',
      storm: 'найзағай',
    },
    wind: 'жел',
    windUnit: 'м/с',
  },
  uz: {
    features: [
      'Kislorodli kosmetika — Faberlicning patentlangan texnologiyasi',
      'O‘z ishlab chiqarishi va sifat nazorati',
      'Har 3 haftada yangi katalog',
      'Yuz va tana parvarishi, dekorativ kosmetika',
      'Ayollar va erkaklar uchun parfyumeriya',
      'Salomatlik: BFQ va funksional ovqatlanish',
      'Kiyim, poyabzal va aksessuarlar',
      'Uy uchun mahsulotlar va maishiy kimyo',
      'Ro‘yxatdan o‘tgan xaridorlarga chegirmalar',
      'Faberlic bilan biznes: daromad, martaba va o‘qitish',
      'Onlayn buyurtma va yetkazib berish',
      'Mahsulot tanlash bo‘yicha bepul maslahat',
    ],
    weatherIn: 'Bishkekda ob-havo',
    weatherLoading: 'yuklanmoqda…',
    weatherUnavailable: 'ma’lumot yo‘q',
    conditions: {
      clear: 'ochiq',
      partly: 'qisman bulutli',
      cloudy: 'bulutli',
      fog: 'tuman',
      drizzle: 'mayda yomg‘ir',
      rain: 'yomg‘ir',
      snow: 'qor',
      storm: 'momaqaldiroq',
    },
    wind: 'shamol',
    windUnit: 'm/s',
  },
};
