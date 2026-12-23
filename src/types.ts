export type LanguageCode = 'ru' | 'ky' | 'tr' | 'kk' | 'uz';

export type PageRoute =
  | 'home'
  | 'catalog'
  | 'about'
  | 'business'
  | 'reviews'
  | 'faq'
  | 'contacts'
  | 'admin';

export type ProductCategory =
  | 'cosmetics'
  | 'skincare'
  | 'perfumery'
  | 'supplements'
  | 'clothing'
  | 'accessories'
  | 'home';

export interface Product {
  id: string;
  article: string;
  name: string;
  category: ProductCategory;
  series: string;
  price: number;
  volume?: string;
  description: string;
  image: string;
  inStock: boolean;
  featured: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderRecord {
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

export interface ConsultantApplication {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  country: string;
  comment: string;
  createdAt: string;
}

export interface ConsultationRequest {
  id: string;
  name: string;
  phone: string;
  topic: string;
  message: string;
  channel: 'site' | 'telegram' | 'whatsapp';
  createdAt: string;
}

export interface CustomerReview {
  id: string;
  authorName: string;
  city: string;
  rating: number;
  productTitle: string;
  text: string;
  status: 'published' | 'pending';
  createdAt: string;
}

export interface PublicTelegramInfo {
  enabled: boolean;
  botUsername: string;
  botUrl: string;
}

export interface AdminTelegramSettings {
  enabled: boolean;
  botUsername: string;
  adminChatId: string;
  hasToken: boolean;
  maskedToken: string;
  webhookSecret: string;
}

export type CatalogLanguageLinks = Record<LanguageCode, string>;

export interface LiveCatalog {
  id: number;
  kind: string;
  title: string;
  issue: string;
  dates: string;
  cover: string;
  lang: string;
}

export interface BootstrapResponse {
  /** null, если faberlic.com сейчас недоступен */
  officialCatalogs?: LiveCatalog[] | null;
  products: Product[];
  reviews: CustomerReview[];
  telegram: PublicTelegramInfo;
  catalogLinks?: CatalogLanguageLinks;
  adminClaimed: boolean;
  envPasscodeActive: boolean;
}
