import { LanguageCode } from './types';

/**
 * Официальные цифровые каталоги Faberlic (Кыргызстан).
 * Новый каталог выходит примерно раз в 3 недели: добавьте запись сюда,
 * номер страницы и обложку можно взять на https://faberlic.com/kg/ru/catalogs
 * Закончившиеся каталоги скрываются сами по дате `end`.
 */
export interface OfficialCatalog {
  id: number;
  kind: 'main' | 'health';
  issue: string;
  /** Первый и последний день действия, ГГГГ-ММ-ДД (время Бишкека) */
  start: string;
  end: string;
  cover: string;
  lang?: string;
}

const COVER_BASE = 'https://images.faberlic.com/digital-catalog/';
export const ALL_CATALOGS_URL = 'https://faberlic.com/kg/ru/catalogs';

export const OFFICIAL_CATALOGS: OfficialCatalog[] = [
  {
    id: 1348,
    kind: 'main',
    issue: '18/2026',
    start: '2026-12-07',
    end: '2026-12-27',
    cover: `${COVER_BASE}76f31563-be61-461e-94f4-81fdeb61222f.jpg`,
  },
  {
    id: 1365,
    kind: 'main',
    issue: '01/2027',
    start: '2026-12-28',
    end: '2027-01-17',
    cover: `${COVER_BASE}d6ecc5cb-53dd-4438-b334-30e1665ab21b.jpg`,
  },
  {
    id: 1370,
    kind: 'health',
    issue: '18/2026',
    start: '2026-12-07',
    end: '2026-12-27',
    cover: `${COVER_BASE}e0dfbf46-b6e8-4d2d-8575-9429f86d373a.jpg`,
    lang: 'Русский',
  },
  {
    id: 1371,
    kind: 'health',
    issue: '18/2026',
    start: '2026-12-07',
    end: '2026-12-27',
    cover: `${COVER_BASE}a5aeaae8-f9f4-49e6-a504-b3251f6d5eb3.jpg`,
    lang: 'Кыргызча',
  },
];

export const catalogUrl = (c: OfficialCatalog) => `${ALL_CATALOGS_URL}/${c.id}`;

/** Сегодняшняя дата в Бишкеке в виде ГГГГ-ММ-ДД */
export const bishkekToday = () =>
  new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString().slice(0, 10);

export interface CatalogTexts {
  title: string;
  subtitle: string;
  main: string;
  health: string;
  current: string;
  next: string;
  open: string;
  all: string;
}

export const CATALOG_TEXTS: Record<LanguageCode, CatalogTexts> = {
  ru: {
    title: 'Каталоги Faberlic',
    subtitle: 'Выберите каталог и листайте его на официальном сайте. Заказ можно отправить нам в WhatsApp.',
    main: 'Основной каталог',
    health: 'Продукты для здоровья',
    current: 'Действует сейчас',
    next: 'Следующий',
    open: 'Смотреть каталог',
    all: 'Все каталоги на faberlic.com',
  },
  ky: {
    title: 'Faberlic каталогдору',
    subtitle: 'Каталогду тандап, расмий сайттан барактап көрүңүз. Буйрутманы бизге WhatsApp аркылуу жөнөтсөңүз болот.',
    main: 'Негизги каталог',
    health: 'Ден соолукка арналган азыктар',
    current: 'Азыр жарактуу',
    next: 'Кийинки',
    open: 'Каталогду көрүү',
    all: 'faberlic.com сайтындагы бардык каталогдор',
  },
  tr: {
    title: 'Faberlic katalogları',
    subtitle: 'Bir katalog seçin ve resmi sitede inceleyin. Siparişinizi bize WhatsApp ile gönderebilirsiniz.',
    main: 'Ana katalog',
    health: 'Sağlık ürünleri',
    current: 'Şu an geçerli',
    next: 'Sıradaki',
    open: 'Kataloğu incele',
    all: 'faberlic.com’daki tüm kataloglar',
  },
  kk: {
    title: 'Faberlic каталогтары',
    subtitle: 'Каталогты таңдап, ресми сайтта парақтаңыз. Тапсырысты бізге WhatsApp арқылы жібере аласыз.',
    main: 'Негізгі каталог',
    health: 'Денсаулыққа арналған өнімдер',
    current: 'Қазір жарамды',
    next: 'Келесі',
    open: 'Каталогты көру',
    all: 'faberlic.com сайтындағы барлық каталогтар',
  },
  uz: {
    title: 'Faberlic kataloglari',
    subtitle: 'Katalogni tanlang va rasmiy saytda varaqlang. Buyurtmani bizga WhatsApp orqali yuborishingiz mumkin.',
    main: 'Asosiy katalog',
    health: 'Salomatlik uchun mahsulotlar',
    current: 'Hozir amalda',
    next: 'Keyingi',
    open: 'Katalogni ko‘rish',
    all: 'faberlic.com saytidagi barcha kataloglar',
  },
};
