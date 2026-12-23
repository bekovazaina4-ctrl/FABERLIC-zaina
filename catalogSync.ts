/**
 * Автоматическая синхронизация с официальным сайтом Faberlic (Кыргызстан).
 *
 * Берёт открытые данные, которые faberlic.com показывает любому гостю:
 * список действующих каталогов, цены по каталогу и наличие. Когда Faberlic
 * переключает каталог, сайт подхватывает его в течение часа. Если faberlic.com
 * недоступен, используется последний удачный ответ, затем данные из кода.
 */
const API = 'https://faberlic.com/flecom/api/v1';
const STORE = 'KGZ_9400';
const IMAGE_BASE = 'https://images.faberlic.com/imo/transform/profile=w480/product/';
const FRESH_MS = 60 * 60 * 1000;
const RETRY_MS = 5 * 60 * 1000;
const TIMEOUT_MS = 6000;
const CHUNK = 20;

export interface LiveCatalog {
  id: number;
  kind: string;
  title: string;
  issue: string;
  /** Дни действия в виде ДД.ММ, если они указаны в названии */
  dates: string;
  cover: string;
  lang: string;
}

interface LiveItem {
  price: number;
  inStock: boolean;
  image: string;
}

interface Snapshot {
  catalogs: LiveCatalog[];
  items: Map<string, LiveItem>;
  fetchedAt: number;
}

let snapshot: Snapshot | null = null;
let lastAttempt = 0;
let inFlight: Promise<void> | null = null;

/** Код товара Faberlic берётся из адреса его официального фото */
export function productCode(image: string): string {
  return image.match(/^https:\/\/images\.faberlic\.com\/.*\/product\/([\w-]+)\/[^/]+$/)?.[1] ?? '';
}

async function getJson(path: string): Promise<{ data?: unknown }> {
  const res = await fetch(`${API}/${path}`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`faberlic.com ${res.status}`);
  return (await res.json()) as { data?: unknown };
}

async function fetchCatalogs(): Promise<LiveCatalog[]> {
  const { data } = await getJson(`digital_catalog?baseStore=${STORE}&language=ru`);
  if (!Array.isArray(data)) throw new Error('Unexpected catalog response');
  const list = data
    .filter(
      (c) =>
        Number.isInteger(c?.id) &&
        typeof c.title === 'string' &&
        typeof c.coverUrl === 'string' &&
        c.coverUrl.startsWith('https://images.faberlic.com/')
    )
    .map((c): LiveCatalog => {
      const title = c.title as string;
      const issue = title.match(/(\d{1,2})\s*\/\s*(\d{4})/);
      const dates = title.match(/(\d{2}\.\d{2})\s*[–—-]\s*(\d{2}\.\d{2})/);
      return {
        id: c.id,
        kind: String(c.kind ?? ''),
        title,
        issue: issue ? `${issue[1]}/${issue[2]}` : '',
        dates: dates ? `${dates[1]}–${dates[2]}` : '',
        cover: c.coverUrl,
        lang: c.kind === 'mainCatalog' ? '' : /ден соолук|[үөң]/i.test(title) ? 'Кыргызча' : 'Русский',
      };
    });
  if (list.length === 0) throw new Error('Empty catalog list');
  for (const c of list) {
    if (!c.dates) c.dates = list.find((m) => m.dates && m.issue === c.issue)?.dates ?? '';
  }
  return list;
}

async function fetchItems(codes: string[]): Promise<Map<string, LiveItem>> {
  const chunks: string[][] = [];
  for (let i = 0; i < codes.length; i += CHUNK) chunks.push(codes.slice(i, i + CHUNK));
  const result = new Map<string, LiveItem>();
  const pages = await Promise.all(
    chunks.map((chunk) => {
      const query = chunk.map((c) => `codes[]=${encodeURIComponent(c)}`).join('&');
      return getJson(`products/find_by_codes?baseStore=${STORE}&language=ru&${query}`);
    })
  );
  for (const { data } of pages) {
    if (!Array.isArray(data)) throw new Error('Unexpected product response');
    for (const p of data) {
      if (typeof p?.code !== 'string') continue;
      const pics = Array.isArray(p.attach) ? p.attach : [];
      const pic = pics.find((a: { isDefault?: boolean }) => a.isDefault) ?? pics[0];
      const price = Number(p.catalogPrice ?? p.price);
      result.set(p.code, {
        price: Number.isFinite(price) && price > 0 ? Math.round(price) : 0,
        inStock: Boolean(p.inStock && p.availableSale),
        image: typeof pic?.file === 'string' ? IMAGE_BASE + pic.file : '',
      });
    }
  }
  if (codes.length > 0 && result.size === 0) throw new Error('Empty product list');
  return result;
}

export async function syncCatalog(images: string[]): Promise<void> {
  const now = Date.now();
  if (snapshot && now - snapshot.fetchedAt < FRESH_MS) return;
  if (inFlight) return inFlight;
  if (now - lastAttempt < RETRY_MS) return;
  lastAttempt = now;
  const codes = [...new Set(images.map(productCode).filter(Boolean))];
  inFlight = Promise.all([fetchCatalogs(), fetchItems(codes)])
    .then(([catalogs, items]) => {
      snapshot = { catalogs, items, fetchedAt: Date.now() };
    })
    .catch((err) => {
      console.error('Faberlic sync failed', err instanceof Error ? err.message : err);
    })
    .finally(() => {
      inFlight = null;
    });
  return inFlight;
}

/** Подставляет цену, наличие и фото действующего каталога */
export function withLivePrices<T extends { image: string; price: number; inStock: boolean }>(
  products: T[]
): T[] {
  if (!snapshot) return products;
  const { items } = snapshot;
  return products.map((p) => {
    const code = productCode(p.image);
    if (!code) return p;
    const live = items.get(code);
    if (!live || !live.price) return { ...p, inStock: false };
    return {
      ...p,
      price: live.price,
      inStock: p.inStock && live.inStock,
      image: live.image || p.image,
    };
  });
}

export function liveCatalogs(): LiveCatalog[] | null {
  return snapshot?.catalogs ?? null;
}
