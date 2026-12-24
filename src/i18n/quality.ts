import { LanguageCode } from '../types';

/** Страница компании на faberlic.com, откуда взяты сведения (раздел «Стандарты качества») */
export const QUALITY_SOURCE_URL =
  'https://faberlic.com/index.php?option=com_content&view=category&layout=blog&id=13&Itemid=5306';

/** Письмо об испытаниях методом in vitro. Действительно до 21.10.2027: после этой даты заменить */
export const IN_VITRO_DOC_URL =
  'https://faberlic.com/attachments/content/about/files/in_vitro_certif.pdf';

export type QualityKey = 'safety' | 'halal' | 'iso' | 'gmp';

export interface QualityBundle {
  kicker: string;
  title: string;
  lead: string;
  items: Record<QualityKey, { title: string; desc: string }>;
  viewDoc: string;
  source: string;
}

export const QUALITY: Record<LanguageCode, QualityBundle> = {
  ru: {
    kicker: 'Качество и безопасность',
    title: 'Стандарты качества',
    lead: 'Сведения с официального сайта Faberlic.',
    items: {
      safety: {
        title: 'Оценка безопасности',
        desc: 'Безопасность косметики проверяют в лаборатории методом in vitro. На животных её не тестируют.',
      },
      halal: {
        title: 'Сертификат «Халал»',
        desc: 'Компания заявляет, что в продукции нет запрещённых для мусульман ингредиентов и она отвечает канонам ислама.',
      },
      iso: {
        title: 'ISO 9001:2015',
        desc: 'Система управления качеством при разработке и производстве парфюмерии и косметики.',
      },
      gmp: {
        title: 'GMP',
        desc: 'Международные правила надлежащего производства для оборудования и технологий. Продукцию также проверяют по ГОСТ и СанПиН.',
      },
    },
    viewDoc: 'Открыть документ (PDF)',
    source: 'Подробнее на faberlic.com',
  },
  ky: {
    kicker: 'Сапат жана коопсуздук',
    title: 'Сапат стандарттары',
    lead: 'Маалымат Faberlic компаниясынын расмий сайтынан алынды.',
    items: {
      safety: {
        title: 'Коопсуздукту баалоо',
        desc: 'Косметиканын коопсуздугу лабораторияда in vitro ыкмасы менен текшерилет. Жаныбарларга сыналбайт.',
      },
      halal: {
        title: '«Халал» сертификаты',
        desc: 'Компаниянын маалыматы боюнча, продукцияда мусулмандарга тыюу салынган ингредиенттер жок жана ал ислам эрежелерине ылайык келет.',
      },
      iso: {
        title: 'ISO 9001:2015',
        desc: 'Парфюмерияны жана косметиканы иштеп чыгууда, өндүрүүдө сапатты башкаруу системасы.',
      },
      gmp: {
        title: 'GMP',
        desc: 'Жабдууларга жана технологияга коюлган талаптарга ылайык өндүрүүнүн эл аралык эрежелери. Продукция ГОСТ жана СанПиН боюнча да текшерилет.',
      },
    },
    viewDoc: 'Документти ачуу (PDF)',
    source: 'Толугураак faberlic.com сайтында',
  },
  tr: {
    kicker: 'Kalite ve güvenlik',
    title: 'Kalite standartları',
    lead: 'Bilgiler Faberlic resmi sitesinden alınmıştır.',
    items: {
      safety: {
        title: 'Güvenlik değerlendirmesi',
        desc: 'Kozmetik ürünlerin güvenliği laboratuvarda in vitro yöntemiyle incelenir. Hayvanlar üzerinde test yapılmaz.',
      },
      halal: {
        title: 'Helal sertifikası',
        desc: 'Şirketin beyanına göre ürünler Müslümanlara yasak bileşen içermez ve İslami kurallara uygundur.',
      },
      iso: {
        title: 'ISO 9001:2015',
        desc: 'Parfüm ve kozmetik geliştirme ile üretiminde kalite yönetim sistemi.',
      },
      gmp: {
        title: 'GMP',
        desc: 'Ekipman ve teknoloji için uluslararası iyi üretim uygulamaları. Ürünler GOST ve SanPiN kurallarına göre de test edilir.',
      },
    },
    viewDoc: 'Belgeyi aç (PDF)',
    source: 'Ayrıntılar faberlic.com sitesinde',
  },
  kk: {
    kicker: 'Сапа және қауіпсіздік',
    title: 'Сапа стандарттары',
    lead: 'Мәлімет Faberlic компаниясының ресми сайтынан алынды.',
    items: {
      safety: {
        title: 'Қауіпсіздікті бағалау',
        desc: 'Косметиканың қауіпсіздігі зертханада in vitro әдісімен тексеріледі. Жануарларға сынақ жасалмайды.',
      },
      halal: {
        title: '«Халал» сертификаты',
        desc: 'Компанияның мәліметінше, өнімде мұсылмандарға тыйым салынған ингредиенттер жоқ және ол ислам қағидаларына сай келеді.',
      },
      iso: {
        title: 'ISO 9001:2015',
        desc: 'Парфюмерия мен косметиканы әзірлеу және өндіру кезіндегі сапаны басқару жүйесі.',
      },
      gmp: {
        title: 'GMP',
        desc: 'Жабдық пен технологияға арналған тиісті өндірістің халықаралық ережелері. Өнім ГОСТ және СанПиН бойынша да тексеріледі.',
      },
    },
    viewDoc: 'Құжатты ашу (PDF)',
    source: 'Толығырақ faberlic.com сайтында',
  },
  uz: {
    kicker: 'Sifat va xavfsizlik',
    title: 'Sifat standartlari',
    lead: 'Maʼlumotlar Faberlic rasmiy saytidan olingan.',
    items: {
      safety: {
        title: 'Xavfsizlikni baholash',
        desc: 'Kosmetika xavfsizligi laboratoriyada in vitro usulida tekshiriladi. Hayvonlarda sinov oʻtkazilmaydi.',
      },
      halal: {
        title: '«Halol» sertifikati',
        desc: 'Kompaniya maʼlumotiga koʻra, mahsulotlarda musulmonlarga taqiqlangan tarkibiy qismlar yoʻq va ular islom qoidalariga mos keladi.',
      },
      iso: {
        title: 'ISO 9001:2015',
        desc: 'Parfyumeriya va kosmetikani ishlab chiqish hamda tayyorlashda sifatni boshqarish tizimi.',
      },
      gmp: {
        title: 'GMP',
        desc: 'Uskuna va texnologiyalar uchun xalqaro tegishli ishlab chiqarish qoidalari. Mahsulotlar GOST va SanPiN boʻyicha ham tekshiriladi.',
      },
    },
    viewDoc: 'Hujjatni ochish (PDF)',
    source: 'Batafsil faberlic.com saytida',
  },
};
