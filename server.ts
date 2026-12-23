import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';

dotenv.config();

const PORT = 3000;
const BUNDLED_STORE_PATH = path.resolve(process.cwd(), 'data', 'store.json');
// Vercel's filesystem is read-only except /tmp, which is per-instance and
// temporary: data written there is lost when the instance is recycled.
const DATA_DIR = process.env.VERCEL ? '/tmp/faberlic-data' : path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');
const IN_MEMORY_SESSION_SECRET = crypto.randomBytes(32).toString('hex');

const VALID_CATEGORIES = new Set([
  'cosmetics',
  'skincare',
  'perfumery',
  'supplements',
  'clothing',
  'accessories',
  'home',
]);

interface StoreProduct {
  id: string;
  article: string;
  name: string;
  category: string;
  series: string;
  price: number;
  volume?: string;
  description: string;
  image: string;
  inStock: boolean;
  featured: boolean;
}

interface StoreOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  deliveryMethod: 'pickup' | 'courier' | 'whatsapp';
  comment: string;
  items: Array<{
    productId: string;
    article: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  totalAmount: number;
  status: 'new' | 'confirmed' | 'delivered';
  createdAt: string;
}

interface StoreConsultant {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  country: string;
  comment: string;
  createdAt: string;
}

interface StoreConsultation {
  id: string;
  name: string;
  phone: string;
  topic: string;
  message: string;
  channel: 'site' | 'telegram' | 'whatsapp';
  createdAt: string;
}

interface StoreReview {
  id: string;
  authorName: string;
  city: string;
  rating: number;
  productTitle: string;
  text: string;
  status: 'published' | 'pending';
  createdAt: string;
}

type SupportedLang = 'ru' | 'ky' | 'tr' | 'kk' | 'uz';

const DEFAULT_CATALOG_LINKS: Record<SupportedLang, string> = {
  ru: 'https://faberlic.com/kg/ru/catalogs',
  ky: 'https://faberlic.com/kg/ky/catalogs',
  tr: 'https://faberlic.com/tr/tr/catalogs',
  kk: 'https://faberlic.com/kz/kk/catalogs',
  uz: 'https://faberlic.com/uz/uz/catalogs',
};

interface StoreData {
  adminCredential: {
    salt: string;
    hash: string;
  } | null;
  telegram: {
    enabled: boolean;
    botToken: string;
    botUsername: string;
    adminChatId: string;
    webhookSecret: string;
  };
  catalogLinks: Record<SupportedLang, string>;
  products: StoreProduct[];
  orders: StoreOrder[];
  consultants: StoreConsultant[];
  consultations: StoreConsultation[];
  reviews: StoreReview[];
}

const INITIAL_PRODUCTS: StoreProduct[] = [
  {
    "id": "prod-13031",
    "article": "13031",
    "name": "Омолаживающий крем для лица PDRN",
    "category": "skincare",
    "series": "PDRN",
    "price": 1049,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/01080201-097434/80938bea.jpg",
    "inStock": true,
    "featured": true
  },
  {
    "id": "prod-13033",
    "article": "13033",
    "name": "Омолаживающая сыворотка для лица PDRN",
    "category": "skincare",
    "series": "PDRN",
    "price": 735,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/01080201-097436/036678a2.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-12009",
    "article": "12009",
    "name": "Дневной крем SPF 50 Expert",
    "category": "skincare",
    "series": "Expert",
    "price": 525,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/01080101-056367/da8f6d25.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-1570",
    "article": "1570",
    "name": "Дневной крем для лица Illuminating Skin",
    "category": "skincare",
    "series": "Illuminating Skin",
    "price": 1049,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/01080201-050944/163df277.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-2817",
    "article": "2817",
    "name": "Гиалуроновый увлажняющий дневной крем для лица HyaluronCa",
    "category": "skincare",
    "series": "HyaluronCa",
    "price": 419,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/01080201-027398/4f6c908b.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-3791",
    "article": "3791",
    "name": "Духи для женщин Aora",
    "category": "perfumery",
    "series": "Aora",
    "price": 1575,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/010501-105913/3a8fe5d2.jpg",
    "inStock": true,
    "featured": true
  },
  {
    "id": "prod-3790",
    "article": "3790",
    "name": "Парфюмерная вода для женщин Aora",
    "category": "perfumery",
    "series": "Aora",
    "price": 1365,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/010501-092092/222c0e11.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-3236",
    "article": "3236",
    "name": "Парфюмерная вода для мужчин Viking",
    "category": "perfumery",
    "series": "Viking",
    "price": 2099,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/010502-032692/1fee6edb.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-56879",
    "article": "56879",
    "name": "Тушь для ресниц с эффектом панорамного объема Big City Lash, тон черный",
    "category": "cosmetics",
    "series": "Big City Lash",
    "price": 205,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/01020104-105325/8cacf00b.jpg",
    "inStock": true,
    "featured": true
  },
  {
    "id": "prod-56797",
    "article": "56797",
    "name": "Гиалуроновая объемная тушь для ресниц Hyaluronic Makeup",
    "category": "cosmetics",
    "series": "Hyaluronic Makeup",
    "price": 209,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/01020104-065452/f5fce2be.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-40783-40797",
    "article": "40783-40797",
    "name": "Губная помада GlamShine",
    "category": "cosmetics",
    "series": "GlamShine",
    "price": 189,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан). Несколько вариантов: уточните оттенок или размер при заказе.",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/0199-016457/bdbc68ae.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-5905-5906",
    "article": "5905-5906",
    "name": "Фиксирующая тушь для объема бровей It’s Collagen",
    "category": "cosmetics",
    "series": "It’s Collagen",
    "price": 399,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан). Несколько вариантов: уточните оттенок или размер при заказе.",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/0199-104775/e2561a1d.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-15837",
    "article": "15837",
    "name": "БАД «Коэнзим Q10» Molecular Force",
    "category": "supplements",
    "series": "Molecular Force",
    "price": 1889,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан). БАД, не является лекарственным средством.",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/011006-068937/82fa2aef.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-15841",
    "article": "15841",
    "name": "БАД «Кардиоподдержка» Molecular Force",
    "category": "supplements",
    "series": "Molecular Force",
    "price": 1995,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан). БАД, не является лекарственным средством.",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/011006-068932/ac1ecfc9.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-600998",
    "article": "600998",
    "name": "Женский палантин, цвет лиловый",
    "category": "clothing",
    "series": "Faberlic Fashion",
    "price": 1449,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/0115-094989/a6cdf5f5.jpg",
    "inStock": true,
    "featured": true
  },
  {
    "id": "prod-600999",
    "article": "600999",
    "name": "Женский палантин, анималистичный принт",
    "category": "clothing",
    "series": "Faberlic Fashion",
    "price": 1449,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/0115-094990/e722cb99.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-892024-892029",
    "article": "892024-892029",
    "name": "Женская футболка, цвет белый",
    "category": "clothing",
    "series": "Faberlic Fashion",
    "price": 1449,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан). Несколько вариантов: уточните оттенок или размер при заказе.",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/0199-100639/221d4c39.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-910746",
    "article": "910746",
    "name": "Большая сумка-шопер",
    "category": "accessories",
    "series": "Faberlic Accessories",
    "price": 735,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/011008-108767/f25c73fb.jpg",
    "inStock": true,
    "featured": true
  },
  {
    "id": "prod-600986",
    "article": "600986",
    "name": "Женская сумка-шопер, цвет кремовый",
    "category": "accessories",
    "series": "Faberlic Accessories",
    "price": 3865,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/02060501-094686/0cf3351b.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-30038",
    "article": "30038",
    "name": "Кислородный отбеливатель Extra White",
    "category": "home",
    "series": "Faberlic Home",
    "price": 459,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/011009-093018/7ffbf862.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-30871",
    "article": "30871",
    "name": "Парфюмированный кондиционер для белья Aromatherapy «Табак и ваниль»",
    "category": "home",
    "series": "Aromatherapy",
    "price": 345,
    "volume": "",
    "description": "Товар из каталога Faberlic №18/2026 (Кыргызстан).",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/011009-097805/41aa6162.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-3163",
    "article": "3163",
    "name": "Парфюмерная вода для женщин Beauty Cafe",
    "category": "perfumery",
    "series": "Beauty Cafe",
    "price": 735,
    "volume": "60 мл",
    "description": "Утончённый пудрово-цветочный аромат с нотами флёрдоранжа, фиалки, ириса и сливочной ванили.",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/010501-053537/6aa65374.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-15834",
    "article": "15834",
    "name": "Мультивитаминный и минеральный комплекс для женщин Форте",
    "category": "supplements",
    "series": "Molecular Force",
    "price": 2099,
    "volume": "60 капсул",
    "description": "Сбалансированный комплекс витаминов, минералов и биодоступных нутриентов для энергии, гормонального баланса и красоты кожи.",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/011006-068946/3c7aa455.jpg",
    "inStock": true,
    "featured": true
  },
  {
    "id": "prod-16016",
    "article": "16016",
    "name": "Ферментный комплекс Molecular Force",
    "category": "supplements",
    "series": "Molecular Force",
    "price": 1049,
    "volume": "60 капсул",
    "description": "Поддерживает комфортное пищеварение, усвоение питательных веществ и лёгкость после приёма пищи.",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/011006-085432/b29f232a.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-30352",
    "article": "30352",
    "name": "Гель-ультраконцентрат для мытья посуды Aroma & Clean «Пионовый соблазн»",
    "category": "home",
    "series": "Faberlic Home",
    "price": 229,
    "volume": "500 мл",
    "description": "Экономичный концентрат с нежным цветочным ароматом эффективно справляется с жиром даже в холодной воде и бережно относится к коже рук.",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/011009-094140/6f6d35ad.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-30116",
    "article": "30116",
    "name": "Пенное средство «Антижир» для кухни Soo-Yun",
    "category": "home",
    "series": "Faberlic Home",
    "price": 279,
    "volume": "500 мл",
    "description": "Активная формула быстро растворяет сложные кухонные загрязнения на плитах, духовых шкафах и вытяжках без резкого запаха.",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/011009-094153/f07f82e0.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-30160",
    "article": "30160",
    "name": "Таблетки для посудомоечных машин «Все в 1»",
    "category": "home",
    "series": "Faberlic Home",
    "price": 1049,
    "volume": "20 шт",
    "description": "Безупречная чистота и зеркальный блеск посуды и стекла без разводов, с защитой от накипи.",
    "image": "https://images.faberlic.com/imo/transform/profile=w480/product/prod/product/011009-094137/1579ec2f.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-5796",
    "article": "5796",
    "name": "Кислородный увлажняющий крем для лица Global Oxygen",
    "category": "skincare",
    "series": "Global Oxygen",
    "price": 839,
    "volume": "50 мл",
    "description": "Интенсивно увлажняет кожу и активизирует клеточное дыхание благодаря запатентованному кислородному комплексу Novaftem-O2 и технологии Never Stop Energy.",
    "image": "/src/assets/images/cat_skincare_oxygen_1796237092202.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-5797",
    "article": "5797",
    "name": "Кислородный питательный крем для лица Global Oxygen",
    "category": "skincare",
    "series": "Global Oxygen",
    "price": 839,
    "volume": "50 мл",
    "description": "Питательная формула для восстановления защитного барьера, повышения упругости и сияния кожи в течение всего дня.",
    "image": "/src/assets/images/cat_skincare_oxygen_1796237092202.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-5792",
    "article": "5792",
    "name": "Кислородный крем для век Global Oxygen",
    "category": "skincare",
    "series": "Global Oxygen",
    "price": 525,
    "volume": "15 мл",
    "description": "Деликатно ухаживает за нежной кожей вокруг глаз, уменьшает следы усталости и повышает тонус.",
    "image": "/src/assets/images/cat_skincare_oxygen_1796237092202.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-5795",
    "article": "5795",
    "name": "Кислородный мусс для глубокого очищения лица",
    "category": "skincare",
    "series": "Global Oxygen",
    "price": 419,
    "volume": "75 мл",
    "description": "Воздушный мусс бережно очищает поры от загрязнений и макияжа, сохраняя естественный уровень увлажнённости кожи.",
    "image": "/src/assets/images/cat_skincare_oxygen_1796237092202.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-3030",
    "article": "3030",
    "name": "Парфюмерная вода для женщин Renata",
    "category": "perfumery",
    "series": "Renata",
    "price": 2099,
    "volume": "60 мл",
    "description": "Изысканная цветочно-фруктовая композиция с нотами красного яблока, орхидеи, розы и благородного кашемирового дерева, созданная французским парфюмером Алиенор Массене.",
    "image": "/src/assets/images/cat_perfumery_gold_1796237092289.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-3047",
    "article": "3047",
    "name": "Парфюмерная вода Renata Secret",
    "category": "perfumery",
    "series": "Renata",
    "price": 1049,
    "volume": "30 мл",
    "description": "Чувственный цветочно-зелёный аромат с аккордами бергамота, зелёного инжира, водяной лилии и золотой амбры.",
    "image": "/src/assets/images/cat_perfumery_gold_1796237092289.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-5238",
    "article": "5238",
    "name": "Объёмная тушь для ресниц First Class",
    "category": "cosmetics",
    "series": "Glam Team",
    "price": 419,
    "volume": "10 мл",
    "description": "Создаёт выразительный панорамный объём и чёткое разделение ресниц с первого касания благодаря прямой фибровой щёточке.",
    "image": "/src/assets/images/cat_cosmetics_glam_1796237091574.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-50220",
    "article": "50220",
    "name": "Тушь для бровей Glam Outfit",
    "category": "cosmetics",
    "series": "Glam Team",
    "price": 315,
    "volume": "5.5 мл",
    "description": "Фиксирует форму бровей, придаёт естественную густоту и стойкий натуральный оттенок без утяжеления.",
    "image": "/src/assets/images/cat_cosmetics_glam_1796237091574.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-40461",
    "article": "40461",
    "name": "Жидкая матовая губная помада Stay.True",
    "category": "cosmetics",
    "series": "Glam Team",
    "price": 209,
    "volume": "4 мл",
    "description": "Невесомое бархатное покрытие с высокой пигментацией и комфортной стойкостью в течение всего дня.",
    "image": "/src/assets/images/cat_cosmetics_glam_1796237091574.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-15850",
    "article": "15850",
    "name": "Антиоксидантный комплекс Molecular Force",
    "category": "supplements",
    "series": "Molecular Force",
    "price": 1679,
    "volume": "60 капсул",
    "description": "Мощная формула защиты клеток от окислительного стресса с экстрактами и биоактивными компонентами высокой усвояемости.",
    "image": "/src/assets/images/cat_supplements_wellness_1796237092948.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-600760",
    "article": "600760",
    "name": "Палантин с растительным орнаментом",
    "category": "clothing",
    "series": "Faberlic Fashion",
    "price": 1325,
    "volume": "180 × 70 см",
    "description": "Элегантный мягкий палантин в благородной палитре с утончённым ботаническим рисунком — акцент для делового и вечернего гардероба.",
    "image": "/src/assets/images/cat_home_fashion_1796237092710.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-600761",
    "article": "600761",
    "name": "Палантин с классическим узором пейсли",
    "category": "clothing",
    "series": "Faberlic Fashion",
    "price": 1325,
    "volume": "180 × 70 см",
    "description": "Лёгкая струящаяся ткань с вневременным орнаментом пейсли для гармоничного завершения образа в любой сезон.",
    "image": "/src/assets/images/cat_home_fashion_1796237092710.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-600775",
    "article": "600775",
    "name": "Сумка Lika в терракотовом оттенке",
    "category": "accessories",
    "series": "Faberlic Accessories",
    "price": 2775,
    "volume": "Экокожа",
    "description": "Структурный силуэт, аккуратная золотистая фурнитура и продуманное внутреннее пространство для повседневной элегантности.",
    "image": "/src/assets/images/cat_home_fashion_1796237092710.jpg",
    "inStock": true,
    "featured": false
  },
  {
    "id": "prod-600780",
    "article": "600780",
    "name": "Солнцезащитные очки «Леона»",
    "category": "accessories",
    "series": "Faberlic Accessories",
    "price": 1085,
    "volume": "UV400",
    "description": "Утончённая оправа с защитой от ультрафиолета UV400, подчёркивающая черты лица и придающая образу завершённость.",
    "image": "/src/assets/images/cat_home_fashion_1796237092710.jpg",
    "inStock": true,
    "featured": false
  }
];

function createDefaultStore(): StoreData {
  return {
    adminCredential: null,
    telegram: {
      enabled: false,
      botToken: '',
      botUsername: '',
      adminChatId: '',
      webhookSecret: crypto.randomBytes(16).toString('hex'),
    },
    catalogLinks: { ...DEFAULT_CATALOG_LINKS },
    products: INITIAL_PRODUCTS,
    orders: [],
    consultants: [],
    consultations: [],
    reviews: [],
  };
}

function isAllowedImage(value: string): boolean {
  return (
    value.startsWith('/src/assets/images/') || value.startsWith('https://images.faberlic.com/')
  );
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function normalizeCatalogLinks(raw: unknown): Record<SupportedLang, string> {
  const result = { ...DEFAULT_CATALOG_LINKS };
  if (!raw || typeof raw !== 'object') return result;
  for (const lang of ['ru', 'ky', 'tr', 'kk', 'uz'] as SupportedLang[]) {
    const candidate = (raw as Record<string, unknown>)[lang];
    if (typeof candidate === 'string') {
      const trimmed = candidate.trim().slice(0, 500);
      // Старые адреса вида faberlic.com/ru отдают 404, вместо них берём новые
      const isDeadLink = /^https:\/\/faberlic\.com\/(ru|ky|tr|kk|uz)\/?$/.test(trimmed);
      if (isValidHttpUrl(trimmed) && !isDeadLink) {
        result[lang] = trimmed;
      }
    }
  }
  return result;
}

// Telegram settings from environment variables (e.g. Vercel project settings)
// take precedence over the JSON store, which is not persistent on Vercel.
function applyTelegramEnv(store: StoreData): StoreData {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID?.trim();
  const username = process.env.TELEGRAM_BOT_USERNAME?.trim().replace(/^@/, '');
  if (token) {
    store.telegram.botToken = token;
    store.telegram.enabled = true;
  }
  if (chatId) store.telegram.adminChatId = chatId;
  if (username) store.telegram.botUsername = username;
  return store;
}

function readStore(): StoreData {
  return applyTelegramEnv(readStoreFile());
}

function readStoreFile(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH) && STORE_PATH !== BUNDLED_STORE_PATH && fs.existsSync(BUNDLED_STORE_PATH)) {
    fs.copyFileSync(BUNDLED_STORE_PATH, STORE_PATH);
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial = createDefaultStore();
    writeStore(initial);
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    const defaults = createDefaultStore();
    return {
      adminCredential: parsed.adminCredential ?? null,
      telegram: {
        ...defaults.telegram,
        ...(parsed.telegram ?? {}),
      },
      catalogLinks: normalizeCatalogLinks(parsed.catalogLinks),
      products: Array.isArray(parsed.products) ? parsed.products : defaults.products,
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      consultants: Array.isArray(parsed.consultants) ? parsed.consultants : [],
      consultations: Array.isArray(parsed.consultations) ? parsed.consultations : [],
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
    };
  } catch {
    const fallback = createDefaultStore();
    writeStore(fallback);
    return fallback;
  }
}

function writeStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  // Never write an env-provided bot token into the store file (it is in git).
  const envToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const toWrite =
    envToken && data.telegram.botToken === envToken
      ? { ...data, telegram: { ...data.telegram, botToken: '' } }
      : data;
  const tmpPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(toWrite, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function getSigningSecret(): string {
  return process.env.SESSION_SECRET?.trim() || IN_MEMORY_SESSION_SECRET;
}

function signAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + 12 * 60 * 60 * 1000,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function hashPasscode(passcode: string, salt: string): Buffer {
  return crypto.scryptSync(passcode, salt, 64);
}

function verifyAdminPasscode(passcode: string, store: StoreData): boolean {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  if (envPass) {
    const a = crypto.createHash('sha256').update(passcode).digest();
    const b = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(a, b);
  }
  if (!store.adminCredential) return false;
  const candidate = hashPasscode(passcode, store.adminCredential.salt);
  const stored = Buffer.from(store.adminCredential.hash, 'hex');
  if (candidate.length !== stored.length) return false;
  return crypto.timingSafeEqual(candidate, stored);
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Требуется авторизация администратора.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!verifyAdminToken(token)) {
    res.status(401).json({ error: 'Сессия истекла или токен недействителен.' });
    return;
  }
  next();
}

function isValidTelegramToken(token: string): boolean {
  return /^\d{5,20}:[A-Za-z0-9_-]{20,100}$/.test(token);
}

function maskToken(token: string): string {
  if (!token) return '';
  if (token.length <= 12) return '***';
  return `${token.slice(0, 6)}...${token.slice(-4)}`;
}

async function callTelegramApi(
  botToken: string,
  method: 'getMe' | 'sendMessage',
  body?: Record<string, unknown>
): Promise<{ ok: boolean; result?: unknown; description?: string }> {
  if (!isValidTelegramToken(botToken)) {
    return { ok: false, description: 'Неверный формат токена Telegram Bot API.' };
  }
  const url = new URL(`https://api.telegram.org/bot${botToken}/${method}`);
  const response = await fetch(url.toString(), {
    method: body ? 'POST' : 'GET',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = (await response.json()) as { ok: boolean; result?: unknown; description?: string };
  return data;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Email notifications through Resend (https://resend.com). Configured with
// RESEND_API_KEY and NOTIFY_EMAIL (comma-separated list allowed); RESEND_FROM
// is optional and needs a domain verified in Resend. Without a verified
// domain, onboarding@resend.dev can only send to the Resend account's email.
async function notifyEmailAdmin(text: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = (process.env.NOTIFY_EMAIL ?? '')
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);
  if (!apiKey || to.length === 0) return;
  const from = process.env.RESEND_FROM?.trim() || 'FABERLIC <onboarding@resend.dev>';
  const subject = text.split('\n')[0].slice(0, 150);
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#1C1917">
<h2 style="margin:0 0 12px;font-size:18px;color:#9A732C">${escapeHtml(subject)}</h2>
<pre style="font-family:inherit;white-space:pre-wrap;margin:0">${escapeHtml(text.split('\n').slice(1).join('\n').trim())}</pre>
</div>`;
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to, subject, text, html }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error('Resend error', response.status, (await response.text()).slice(0, 300));
    }
  } catch (err) {
    console.error('Resend request failed', err instanceof Error ? err.message : err);
  }
}

async function notifyTelegramAdmin(store: StoreData, text: string): Promise<void> {
  await Promise.allSettled([sendTelegramNotification(store, text), notifyEmailAdmin(text)]);
}

async function sendTelegramNotification(store: StoreData, text: string): Promise<void> {
  if (!store.telegram.enabled || !store.telegram.botToken || !store.telegram.adminChatId) {
    return;
  }
  try {
    await callTelegramApi(store.telegram.botToken, 'sendMessage', {
      chat_id: store.telegram.adminChatId,
      text,
    });
  } catch {
    // Do not block customer order/form flows if external Telegram API is unreachable
  }
}

function toPublicTelegram(store: StoreData) {
  const cleanUsername = store.telegram.botUsername.replace(/^@/, '').trim();
  const isReady = Boolean(store.telegram.enabled && cleanUsername);
  return {
    enabled: isReady,
    botUsername: cleanUsername,
    botUrl: isReady ? `https://t.me/${cleanUsername}` : '',
  };
}

export function createApp() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Public bootstrap
  app.get('/api/bootstrap', (_req, res) => {
    const store = readStore();
    const envPass = Boolean(process.env.ADMIN_PASSCODE?.trim());
    res.json({
      products: store.products,
      reviews: store.reviews.filter((r) => r.status === 'published'),
      telegram: toPublicTelegram(store),
      catalogLinks: store.catalogLinks,
      adminClaimed: envPass || Boolean(store.adminCredential),
      envPasscodeActive: envPass,
    });
  });

  // Create order (server computes prices & total from catalog)
  app.post('/api/orders', async (req, res) => {
    const body = req.body ?? {};
    const customerName = sanitizeText(body.customerName, 120);
    const phone = sanitizeText(body.phone, 40);
    const city = sanitizeText(body.city, 80);
    const address = sanitizeText(body.address, 240);
    const comment = sanitizeText(body.comment, 500);
    const deliveryMethod =
      body.deliveryMethod === 'courier' || body.deliveryMethod === 'whatsapp'
        ? body.deliveryMethod
        : 'pickup';

    if (!customerName || !phone || !city) {
      res.status(400).json({ error: 'Укажите имя, телефон и город доставки.' });
      return;
    }
    if (!Array.isArray(body.items) || body.items.length === 0) {
      res.status(400).json({ error: 'Корзина пуста.' });
      return;
    }

    const store = readStore();
    const normalizedItems: StoreOrder['items'] = [];
    let totalAmount = 0;

    for (const rawItem of body.items.slice(0, 50)) {
      const productId = sanitizeText(rawItem?.productId, 80);
      const qty = Number(rawItem?.quantity);
      if (!productId || !Number.isInteger(qty) || qty < 1 || qty > 99) {
        res.status(400).json({ error: 'Некорректное количество товара.' });
        return;
      }
      const catalogProduct = store.products.find((p) => p.id === productId);
      if (!catalogProduct) {
        res.status(400).json({ error: 'Товар не найден в каталоге.' });
        return;
      }
      if (!catalogProduct.inStock) {
        res.status(400).json({ error: `Товар «${catalogProduct.name}» временно отсутствует.` });
        return;
      }
      normalizedItems.push({
        productId: catalogProduct.id,
        article: catalogProduct.article,
        name: catalogProduct.name,
        price: catalogProduct.price,
        quantity: qty,
      });
      totalAmount += catalogProduct.price * qty;
    }

    const order: StoreOrder = {
      id: `ord-${crypto.randomUUID()}`,
      orderNumber: `FL-${Date.now().toString().slice(-6)}`,
      customerName,
      phone,
      city,
      address,
      deliveryMethod,
      comment,
      items: normalizedItems,
      totalAmount,
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    store.orders.unshift(order);
    writeStore(store);

    const lines = normalizedItems
      .map((i) => `• ${i.name} (арт. ${i.article}) × ${i.quantity} = ${i.price * i.quantity} сом`)
      .join('\n');
    await notifyTelegramAdmin(
      store,
      `Новый заказ FABERLIC #${order.orderNumber}\nКлиент: ${customerName}\nТелефон: ${phone}\nГород: ${city}\nАдрес: ${address || 'Не указан'}\nСпособ: ${deliveryMethod}\n\n${lines}\n\nИтого: ${totalAmount} сом`
    );

    res.status(201).json({ order });
  });

  // Consultant registration
  app.post('/api/consultants', async (req, res) => {
    const body = req.body ?? {};
    const fullName = sanitizeText(body.fullName, 140);
    const phone = sanitizeText(body.phone, 40);
    const email = sanitizeText(body.email, 140);
    const city = sanitizeText(body.city, 80);
    const country = sanitizeText(body.country, 80) || 'Кыргызстан';
    const comment = sanitizeText(body.comment, 500);

    if (!fullName || !phone || !city) {
      res.status(400).json({ error: 'Заполните ФИО, номер телефона и город.' });
      return;
    }

    const store = readStore();
    const record: StoreConsultant = {
      id: `cons-${crypto.randomUUID()}`,
      fullName,
      phone,
      email,
      city,
      country,
      comment,
      createdAt: new Date().toISOString(),
    };
    store.consultants.unshift(record);
    writeStore(store);

    await notifyTelegramAdmin(
      store,
      `Новая заявка на регистрацию консультанта FABERLIC\nФИО: ${fullName}\nТелефон: ${phone}\nEmail: ${email || '—'}\nСтрана / Город: ${country}, ${city}\nКомментарий: ${comment || '—'}`
    );

    res.status(201).json({ application: record });
  });

  // Online consultation / contact form
  app.post('/api/consultations', async (req, res) => {
    const body = req.body ?? {};
    const name = sanitizeText(body.name, 120);
    const phone = sanitizeText(body.phone, 40);
    const topic = sanitizeText(body.topic, 120) || 'Подбор продукции';
    const message = sanitizeText(body.message, 800);
    const channel =
      body.channel === 'telegram' || body.channel === 'whatsapp' ? body.channel : 'site';

    if (!name || !phone) {
      res.status(400).json({ error: 'Укажите имя и контактный телефон.' });
      return;
    }

    const store = readStore();
    const requestRecord: StoreConsultation = {
      id: `msg-${crypto.randomUUID()}`,
      name,
      phone,
      topic,
      message,
      channel,
      createdAt: new Date().toISOString(),
    };
    store.consultations.unshift(requestRecord);
    writeStore(store);

    await notifyTelegramAdmin(
      store,
      `Запрос на онлайн-консультацию (${topic})\nИмя: ${name}\nТелефон: ${phone}\nСообщение: ${message || '—'}`
    );

    res.status(201).json({ consultation: requestRecord });
  });

  // Submit real customer review
  app.post('/api/reviews', (req, res) => {
    const body = req.body ?? {};
    const authorName = sanitizeText(body.authorName, 80);
    const city = sanitizeText(body.city, 80);
    const productTitle = sanitizeText(body.productTitle, 140);
    const text = sanitizeText(body.text, 600);
    const rating = Number(body.rating);

    if (!authorName || !text || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      res.status(400).json({ error: 'Укажите имя, оценку (1–5) и текст отзыва.' });
      return;
    }

    const store = readStore();
    const review: StoreReview = {
      id: `rev-${crypto.randomUUID()}`,
      authorName,
      city,
      rating,
      productTitle,
      text,
      status: 'published',
      createdAt: new Date().toISOString(),
    };
    store.reviews.unshift(review);
    writeStore(store);

    res.status(201).json({ review });
  });

  // First-run admin passcode claim
  app.post('/api/admin/claim', (req, res) => {
    if (process.env.ADMIN_PASSCODE?.trim()) {
      res.status(403).json({ error: 'Пароль администратора задан через переменные окружения.' });
      return;
    }
    const store = readStore();
    if (store.adminCredential) {
      res.status(409).json({ error: 'Пароль администратора уже установлен.' });
      return;
    }
    const passcode = sanitizeText(req.body?.passcode, 128);
    if (passcode.length < 6) {
      res.status(400).json({ error: 'Пароль должен содержать минимум 6 символов.' });
      return;
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = hashPasscode(passcode, salt).toString('hex');
    store.adminCredential = { salt, hash };
    writeStore(store);

    const token = signAdminToken();
    res.status(201).json({ token });
  });

  // Admin login
  app.post('/api/admin/login', (req, res) => {
    const passcode = sanitizeText(req.body?.passcode, 128);
    if (!passcode) {
      res.status(400).json({ error: 'Введите пароль администратора.' });
      return;
    }
    const store = readStore();
    if (!verifyAdminPasscode(passcode, store)) {
      res.status(401).json({ error: 'Неверный пароль администратора.' });
      return;
    }
    const token = signAdminToken();
    res.json({ token });
  });

  // Admin dashboard data
  app.get('/api/admin/dashboard', requireAdmin, (_req, res) => {
    const store = readStore();
    res.json({
      products: store.products,
      orders: store.orders,
      consultants: store.consultants,
      consultations: store.consultations,
      reviews: store.reviews,
      catalogLinks: store.catalogLinks,
      telegram: {
        enabled: store.telegram.enabled,
        botUsername: store.telegram.botUsername,
        adminChatId: store.telegram.adminChatId,
        hasToken: Boolean(store.telegram.botToken),
        maskedToken: maskToken(store.telegram.botToken),
        webhookSecret: store.telegram.webhookSecret,
      },
    });
  });

  // Admin: update official catalog links per language
  app.put('/api/admin/catalog-links', requireAdmin, (req, res) => {
    const body = req.body ?? {};
    const store = readStore();
    const nextLinks = { ...store.catalogLinks };
    for (const lang of ['ru', 'ky', 'tr', 'kk', 'uz'] as SupportedLang[]) {
      if (body[lang] !== undefined) {
        const candidate = sanitizeText(body[lang], 500);
        if (!isValidHttpUrl(candidate)) {
          res.status(400).json({
            error: `Некорректная ссылка для языка ${lang.toUpperCase()}. Используйте https://...`,
          });
          return;
        }
        nextLinks[lang] = candidate;
      }
    }
    store.catalogLinks = nextLinks;
    writeStore(store);
    res.json({ catalogLinks: store.catalogLinks });
  });

  // Admin: create product
  app.post('/api/admin/products', requireAdmin, (req, res) => {
    const body = req.body ?? {};
    const name = sanitizeText(body.name, 160);
    const article = sanitizeText(body.article, 40);
    const category = sanitizeText(body.category, 40);
    const series = sanitizeText(body.series, 80) || 'Faberlic';
    const volume = sanitizeText(body.volume, 60);
    const description = sanitizeText(body.description, 800);
    const image = sanitizeText(body.image, 260);
    const price = Number(body.price);

    if (!name || !article || !VALID_CATEGORIES.has(category) || !Number.isFinite(price) || price < 0) {
      res.status(400).json({ error: 'Проверьте название, артикул, категорию и цену товара.' });
      return;
    }

    const safeImage = isAllowedImage(image)
      ? image
      : '/src/assets/images/cat_skincare_oxygen_1796237092202.jpg';

    const store = readStore();
    const product: StoreProduct = {
      id: `prod-${crypto.randomUUID().slice(0, 8)}`,
      article,
      name,
      category,
      series,
      price: Math.round(price),
      volume,
      description,
      image: safeImage,
      inStock: Boolean(body.inStock ?? true),
      featured: Boolean(body.featured ?? false),
    };
    store.products.unshift(product);
    writeStore(store);

    res.status(201).json({ product });
  });

  // Admin: update product
  app.put('/api/admin/products/:id', requireAdmin, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const body = req.body ?? {};
    const store = readStore();
    const idx = store.products.findIndex((p) => p.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Товар не найден.' });
      return;
    }
    const existing = store.products[idx];
    const nextPrice = body.price !== undefined ? Number(body.price) : existing.price;
    const nextCategory = body.category ? sanitizeText(body.category, 40) : existing.category;
    if (!Number.isFinite(nextPrice) || nextPrice < 0 || !VALID_CATEGORIES.has(nextCategory)) {
      res.status(400).json({ error: 'Некорректная цена или категория.' });
      return;
    }

    const rawImage = body.image !== undefined ? sanitizeText(body.image, 260) : existing.image;
    const safeImage = isAllowedImage(rawImage) ? rawImage : existing.image;

    const updated: StoreProduct = {
      ...existing,
      article: body.article !== undefined ? sanitizeText(body.article, 40) || existing.article : existing.article,
      name: body.name !== undefined ? sanitizeText(body.name, 160) || existing.name : existing.name,
      category: nextCategory,
      series: body.series !== undefined ? sanitizeText(body.series, 80) : existing.series,
      price: Math.round(nextPrice),
      volume: body.volume !== undefined ? sanitizeText(body.volume, 60) : existing.volume,
      description:
        body.description !== undefined ? sanitizeText(body.description, 800) : existing.description,
      image: safeImage,
      inStock: body.inStock !== undefined ? Boolean(body.inStock) : existing.inStock,
      featured: body.featured !== undefined ? Boolean(body.featured) : existing.featured,
    };

    store.products[idx] = updated;
    writeStore(store);
    res.json({ product: updated });
  });

  // Admin: delete product
  app.delete('/api/admin/products/:id', requireAdmin, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const store = readStore();
    const next = store.products.filter((p) => p.id !== id);
    if (next.length === store.products.length) {
      res.status(404).json({ error: 'Товар не найден.' });
      return;
    }
    store.products = next;
    writeStore(store);
    res.json({ ok: true });
  });

  // Admin: update order status
  app.patch('/api/admin/orders/:id', requireAdmin, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const status = req.body?.status;
    if (status !== 'new' && status !== 'confirmed' && status !== 'delivered') {
      res.status(400).json({ error: 'Недопустимый статус заказа.' });
      return;
    }
    const store = readStore();
    const order = store.orders.find((o) => o.id === id);
    if (!order) {
      res.status(404).json({ error: 'Заказ не найден.' });
      return;
    }
    order.status = status;
    writeStore(store);
    res.json({ order });
  });

  // Admin: moderate or delete reviews
  app.patch('/api/admin/reviews/:id', requireAdmin, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const status = req.body?.status === 'pending' ? 'pending' : 'published';
    const store = readStore();
    const review = store.reviews.find((r) => r.id === id);
    if (!review) {
      res.status(404).json({ error: 'Отзыв не найден.' });
      return;
    }
    review.status = status;
    writeStore(store);
    res.json({ review });
  });

  app.delete('/api/admin/reviews/:id', requireAdmin, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const store = readStore();
    store.reviews = store.reviews.filter((r) => r.id !== id);
    writeStore(store);
    res.json({ ok: true });
  });

  // Admin: save Telegram Bot API settings
  app.put('/api/admin/telegram', requireAdmin, (req, res) => {
    const body = req.body ?? {};
    const store = readStore();
    const incomingToken = sanitizeText(body.botToken, 140);
    const botUsername = sanitizeText(body.botUsername, 80).replace(/^@/, '');
    const adminChatId = sanitizeText(body.adminChatId, 60);
    const enabled = Boolean(body.enabled);

    if (incomingToken && !isValidTelegramToken(incomingToken)) {
      res.status(400).json({
        error: 'Некорректный формат токена Telegram Bot API (ожидается вид 123456:ABC-DEF...).',
      });
      return;
    }

    store.telegram = {
      ...store.telegram,
      enabled,
      botToken: incomingToken || store.telegram.botToken,
      botUsername,
      adminChatId,
    };
    writeStore(store);

    res.json({
      telegram: {
        enabled: store.telegram.enabled,
        botUsername: store.telegram.botUsername,
        adminChatId: store.telegram.adminChatId,
        hasToken: Boolean(store.telegram.botToken),
        maskedToken: maskToken(store.telegram.botToken),
        webhookSecret: store.telegram.webhookSecret,
      },
      publicTelegram: toPublicTelegram(store),
    });
  });

  // Admin: verify Telegram Bot API live via getMe & optional test notification
  app.post('/api/admin/telegram/verify', requireAdmin, async (req, res) => {
    const store = readStore();
    const candidateToken = sanitizeText(req.body?.botToken, 140) || store.telegram.botToken;
    const chatId = sanitizeText(req.body?.adminChatId, 60) || store.telegram.adminChatId;
    const sendTest = Boolean(req.body?.sendTest);

    if (!candidateToken) {
      res.status(400).json({ error: 'Сначала укажите Telegram Bot Token.' });
      return;
    }
    try {
      const me = await callTelegramApi(candidateToken, 'getMe');
      if (!me.ok) {
        res.status(400).json({ error: me.description || 'Не удалось проверить токен через Telegram API.' });
        return;
      }
      const botResult = me.result as { username?: string; first_name?: string } | undefined;
      if (botResult?.username && !store.telegram.botUsername) {
        store.telegram.botUsername = botResult.username;
        writeStore(store);
      }

      if (sendTest && chatId) {
        const msg = await callTelegramApi(candidateToken, 'sendMessage', {
          chat_id: chatId,
          text: 'FABERLIC: подключение Telegram Bot API успешно подтверждено.',
        });
        if (!msg.ok) {
          res.status(400).json({
            error: msg.description || 'Бот найден, но не удалось отправить сообщение в указанный Chat ID.',
          });
          return;
        }
      }

      res.json({
        ok: true,
        botUsername: botResult?.username || store.telegram.botUsername,
        botName: botResult?.first_name || 'Bot',
      });
    } catch {
      res.status(502).json({ error: 'Ошибка соединения с api.telegram.org.' });
    }
  });

  // Telegram Bot Webhook endpoint for customer bot commands
  app.post('/api/telegram/webhook/:secret', async (req, res) => {
    const store = readStore();
    const secretParam = sanitizeText(req.params.secret, 100);
    const a = Buffer.from(secretParam);
    const b = Buffer.from(store.telegram.webhookSecret);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      res.status(403).json({ ok: false });
      return;
    }

    const message = req.body?.message;
    const chatId = message?.chat?.id;
    const text = typeof message?.text === 'string' ? message.text.trim() : '';

    if (chatId && store.telegram.botToken && store.telegram.enabled) {
      let reply =
        'Добро пожаловать в FABERLIC!\nДоступные команды:\n/catalog — популярные товары\n/register — регистрация консультанта (скидка 20–26%)\n/contact — связь с консультантом в WhatsApp';
      if (text.startsWith('/catalog')) {
        const top = store.products
          .filter((p) => p.inStock)
          .slice(0, 5)
          .map((p) => `• ${p.name} (арт. ${p.article}) — ${p.price} сом`)
          .join('\n');
        reply = `Избранные позиции каталога FABERLIC:\n\n${top}`;
      } else if (text.startsWith('/register')) {
        reply =
          'Бесплатная регистрация в FABERLIC даёт скидку от 20% до 26%, подарки по Стартовой программе и возможность онлайн-дохода. Оформите заявку на сайте или напишите в WhatsApp: +996 555 207 292.';
      } else if (text.startsWith('/contact')) {
        reply =
          'Персональная консультация FABERLIC:\nWhatsApp: https://wa.me/996555207292\nInstagram: https://www.instagram.com/zaina_bekova/';
      }
      await callTelegramApi(store.telegram.botToken, 'sendMessage', {
        chat_id: chatId,
        text: reply,
      }).catch(() => undefined);
    }

    res.json({ ok: true });
  });

  // Server-side Gemini AI Consultation Chatbot
  app.post('/api/ai/chat', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error: 'Сервис ИИ-консультанта не настроен: добавьте GEMINI_API_KEY в Settings > Secrets.',
      });
      return;
    }

    const body = req.body ?? {};
    const message = sanitizeText(body.message, 1500);
    const language = sanitizeText(body.language, 10) || 'ru';
    if (!message) {
      res.status(400).json({ error: 'Введите сообщение.' });
      return;
    }

    const rawHistory: unknown[] = Array.isArray(body.history) ? body.history.slice(-12) : [];
    const history = rawHistory
      .filter(
        (item: unknown): item is { role: 'user' | 'model'; text: string } =>
          Boolean(
            item &&
              typeof item === 'object' &&
              ((item as { role?: unknown }).role === 'user' ||
                (item as { role?: unknown }).role === 'model') &&
              typeof (item as { text?: unknown }).text === 'string'
          )
      )
      .map((item: { role: 'user' | 'model'; text: string }) => ({
        role: item.role,
        parts: [{ text: sanitizeText(item.text, 1500) }],
      }))
      .filter((item: { role: 'user' | 'model'; parts: Array<{ text: string }> }) => item.parts[0].text.length > 0);

    const store = readStore();
    const catalogContext = store.products
      .map(
        (p) =>
          `- [Арт. ${p.article}] ${p.name} | Категория: ${p.category} | Серия: ${p.series} | Объём: ${
            p.volume || '—'
          } | Цена: ${p.price} сом | ${p.inStock ? 'В наличии' : 'Нет в наличии'} — ${p.description}`
      )
      .join('\n');

    const telegramLine =
      store.telegram.enabled && store.telegram.botUsername
        ? `Telegram-бот: https://t.me/${store.telegram.botUsername.replace(/^@/, '')}`
        : 'Telegram-бот: подключается через Админ-панель';

    const systemInstruction = `Ты — элегантный, вежливый и компетентный онлайн-консультант официального представительства FABERLIC («FABERLIC — Красота, здоровье и возможности»).
Язык интерфейса пользователя: ${language} (ru=русский, ky=кыргызский, tr=турецкий, kk=казахский, uz=узбекский). Всегда отвечай на том языке, на котором пишет пользователь (а если язык не очевиден, используй язык интерфейса ${language}).

Обязательные правила:
1. Используй ТОЛЬКО проверенные данные из каталога и контактов ниже. НИКОГДА не выдумывай несуществующие товары, артикулы, цены или ссылки.
2. Если пользователь спрашивает о товарах, которых нет в каталоге ниже, честно предложи похожие позиции из каталога или обратись к живому консультанту в WhatsApp.
3. Отвечай лаконично, структурированно и понятно (обычно 2–5 предложений или аккуратный короткий список с артикулами и ценами в сомах). Не используй лишний технический жаргон.

Контакты и условия:
- Адрес пункта выдачи и офиса: г. Бишкек, 7 мкр, дом 53 Б.
- WhatsApp для заказа и консультации: +996 555 207 292 (https://wa.me/996555207292).
- Instagram: @zaina_bekova (https://www.instagram.com/zaina_bekova/).
- ${telegramLine}
- Скидка для зарегистрированных покупателей и консультантов: от 20% до 26% (бесплатная регистрация на странице «Бизнес», есть Стартовая программа с подарками).

Актуальный каталог товаров FABERLIC:
${catalogContext}`;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const sendWithRetry = async () => {
        const delays = [0, 900, 1800];
        let lastErr: unknown;
        for (let attempt = 0; attempt < delays.length; attempt += 1) {
          if (delays[attempt] > 0) {
            await new Promise((r) => setTimeout(r, delays[attempt]));
          }
          try {
            const chat = ai.chats.create({
              model: 'gemini-4-hydrogen',
              ...(history.length > 0 ? { history } : {}),
              config: {
                systemInstruction,
                thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
              },
            });
            return await chat.sendMessage({ message });
          } catch (err: unknown) {
            lastErr = err;
            const status =
              typeof err === 'object' && err !== null && 'status' in err
                ? Number((err as { status?: unknown }).status)
                : undefined;
            const msg = err instanceof Error ? err.message : String(err);
            const isTransient =
              status === 503 ||
              status === 500 ||
              msg.includes('UNAVAILABLE') ||
              msg.includes('high demand');
            if (!isTransient || attempt === delays.length - 1) {
              throw err;
            }
          }
        }
        throw lastErr;
      };

      const response = await sendWithRetry();
      const reply = (response.text ?? '').trim();

      if (!reply) {
        res.status(502).json({ error: 'ИИ-консультант не смог сформировать ответ. Попробуйте ещё раз.' });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : String(err);
      const errStatus =
        typeof err === 'object' && err !== null && 'status' in err
          ? Number((err as { status?: unknown }).status)
          : undefined;
      console.error('[AI Chat Error]', errStatus, errMsg);
      if (
        errStatus === 403 ||
        errMsg.includes('API_KEY_INVALID') ||
        errMsg.includes('API key not valid') ||
        errMsg.includes('PERMISSION_DENIED') ||
        errMsg.includes('403')
      ) {
        res.status(403).json({
          error: 'Проверьте GEMINI_API_KEY в Settings > Secrets и повторите попытку.',
        });
        return;
      }
      if (errStatus === 429 || errMsg.includes('RESOURCE_EXHAUSTED') || errMsg.includes('429')) {
        res.status(429).json({
          error: 'Превышен лимит запросов к ИИ-консультанту. Попробуйте немного позже.',
        });
        return;
      }
      if (errStatus === 503 || errMsg.includes('UNAVAILABLE') || errMsg.includes('high demand')) {
        res.status(503).json({
          error:
            'ИИ-консультант сейчас испытывает высокую нагрузку. Попробуйте ещё раз через пару секунд или напишите в WhatsApp +996 555 207 292.',
        });
        return;
      }
      if (errStatus === 404 || errMsg.includes('NOT_FOUND')) {
        res.status(502).json({
          error: 'Выбранная модель ИИ временно недоступна.',
        });
        return;
      }
      res.status(502).json({ error: 'Не удалось получить ответ от ИИ-консультанта.' });
    }
  });

  return app;
}

async function startServer() {
  const app = createApp();
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FABERLIC server listening on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}
