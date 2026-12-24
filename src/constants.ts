import { CatalogLanguageLinks, ProductCategory } from './types';

export const WHATSAPP_NUMBER_DISPLAY = '+996 555 207 292';
export const WHATSAPP_NUMBER_RAW = '996555207292';
export const INSTAGRAM_URL = 'https://www.instagram.com/zaina_bekova/';

export const DEFAULT_CATALOG_LINKS: CatalogLanguageLinks = {
  ru: 'https://faberlic.com/kg/ru/catalogs',
  ky: 'https://faberlic.com/kg/ky/catalogs',
  tr: 'https://faberlic.com/tr/tr/catalogs',
  kk: 'https://faberlic.com/kz/kk/catalogs',
  uz: 'https://faberlic.com/uz/uz/catalogs',
};

export const HERO_IMAGE = '/src/assets/images/hero_luxury_faberlic_1796237091107.jpg';

// Баннеры в шапке страниц
export const PAGE_BANNERS = {
  home: '/src/assets/images/banner_home_oxygen.jpg',
  catalog: '/src/assets/images/banner_catalog_pdrn.jpg',
  about: '/src/assets/images/banner_about_collagen.jpg',
  business: '/src/assets/images/banner_business_iconic.jpg',
};

export const CATEGORY_IMAGES: Record<ProductCategory, string> = {
  skincare: '/src/assets/images/cat_skincare_oxygen_1796237092202.jpg',
  perfumery: '/src/assets/images/cat_perfumery_gold_1796237092289.jpg',
  cosmetics: '/src/assets/images/cat_cosmetics_glam_1796237091574.jpg',
  supplements: '/src/assets/images/cat_supplements_wellness_1796237092948.jpg',
  clothing: '/src/assets/images/cat_home_fashion_1796237092710.jpg',
  accessories: '/src/assets/images/cat_home_fashion_1796237092710.jpg',
  home: '/src/assets/images/cat_home_fashion_1796237092710.jpg',
};

export const IMAGE_PRESETS = [
  {
    label: 'Кислородный уход (Global Oxygen)',
    url: '/src/assets/images/cat_skincare_oxygen_1796237092202.jpg',
  },
  {
    label: 'Парфюмерия (Crystal & Gold)',
    url: '/src/assets/images/cat_perfumery_gold_1796237092289.jpg',
  },
  {
    label: 'Декоративная косметика (Glam Team)',
    url: '/src/assets/images/cat_cosmetics_glam_1796237091574.jpg',
  },
  {
    label: 'БАДы и здоровье (Molecular Force)',
    url: '/src/assets/images/cat_supplements_wellness_1796237092948.jpg',
  },
  {
    label: 'Одежда, аксессуары и дом',
    url: '/src/assets/images/cat_home_fashion_1796237092710.jpg',
  },
  {
    label: 'Главный имиджевый кадр',
    url: '/src/assets/images/hero_luxury_faberlic_1796237091107.jpg',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}

/** Номер консультанта Faberlic: по нему заказы и регистрации закрепляются за нами */
export const SPONSOR_NUMBER = '740497562';

/** Добавляет номер консультанта к ссылкам на faberlic.com, остальные не меняет */
export function withSponsor(url: string): string {
  try {
    const parsed = new URL(url);
    if (!/(^|\.)faberlic\.com$/.test(parsed.hostname)) return url;
    parsed.searchParams.set('sponsornumber', SPONSOR_NUMBER);
    return parsed.toString();
  } catch {
    return url;
  }
}
