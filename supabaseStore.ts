// Persistent storage in Supabase, through its REST API.
//
// The secret key is read from the server environment only and must never
// reach the browser. Without the key the site falls back to the JSON file
// (see server.ts), which is temporary on Vercel.

const DEFAULT_SUPABASE_URL = 'https://gijrzrsgigmcgvqgvcvj.supabase.co';
const MAX_ROWS = 1000;

type Row = Record<string, any>;
export const RECORD_TABLES = ['orders', 'consultants', 'consultations', 'reviews'] as const;
export type RecordTable = (typeof RECORD_TABLES)[number];
const SETTINGS = ['adminCredential', 'telegram', 'catalogLinks'] as const;

/** The parts of the site store that are kept in Supabase. */
export interface PersistedStore {
  adminCredential: unknown;
  telegram: unknown;
  catalogLinks: unknown;
  products: Array<{ id: string }>;
  orders: Array<{ id: string }>;
  consultants: Array<{ id: string }>;
  consultations: Array<{ id: string }>;
  reviews: Array<{ id: string }>;
}

function getKey(): string {
  return (process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY ?? '').trim();
}

export function supabaseEnabled(): boolean {
  return Boolean(getKey());
}

async function rest(method: string, pathAndQuery: string, body?: unknown, prefer?: string): Promise<any> {
  const base = (process.env.SUPABASE_URL?.trim() || DEFAULT_SUPABASE_URL).replace(/\/$/, '');
  const key = getKey();
  const headers: Record<string, string> = { apikey: key, 'Content-Type': 'application/json' };
  // Legacy service_role keys are JWTs and also go into Authorization.
  if (key.startsWith('eyJ')) headers.Authorization = `Bearer ${key}`;
  if (prefer) headers.Prefer = prefer;
  const response = await fetch(`${base}/rest/v1/${pathAndQuery}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(6000),
  });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`Supabase ${method} ${pathAndQuery.split('?')[0]}: ${response.status} ${text.slice(0, 200)}`);
  }
  return text ? JSON.parse(text) : null;
}

const toSnake = (key: string) => key.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
const toCamel = (key: string) => key.replace(/_([a-z])/g, (_m, c: string) => c.toUpperCase());
const mapKeys = (row: Row, fn: (key: string) => string): Row =>
  Object.fromEntries(Object.entries(row).map(([k, v]) => [fn(k), v]));

/** Load saved data on top of `base` (the store that ships with the code). */
export async function loadFromSupabase<T extends PersistedStore>(
  base: T,
  tables: readonly RecordTable[]
): Promise<T> {
  const [settings, overrides, ...records] = await Promise.all([
    rest('GET', 'settings?select=key,value') as Promise<Row[]>,
    rest('GET', `product_overrides?select=id,deleted,data&order=created_at.desc&limit=${MAX_ROWS}`) as Promise<Row[]>,
    ...tables.map((t) => rest('GET', `${t}?select=*&order=created_at.desc&limit=${MAX_ROWS}`) as Promise<Row[]>),
  ]);
  const store: Row = { ...base, orders: [], consultants: [], consultations: [], reviews: [] };
  for (const { key, value } of settings) {
    if (!SETTINGS.includes(key)) continue;
    store[key] = value && base[key as keyof T] ? { ...(base[key as keyof T] as object), ...value } : value;
  }
  const byId = new Map(overrides.map((o) => [o.id as string, o]));
  const shippedIds = new Set(base.products.map((p) => p.id));
  store.products = [
    ...overrides.filter((o) => !o.deleted && o.data && !shippedIds.has(o.id)).map((o) => o.data),
    ...base.products
      .filter((p) => !byId.get(p.id)?.deleted)
      .map((p) => (byId.get(p.id)?.data as { id: string } | undefined) ?? p),
  ];
  tables.forEach((t, i) => {
    store[t] = records[i].map((row) => mapKeys(row, toCamel));
  });
  return store as T;
}

/** Changed or new items, and ids that disappeared, between two lists. */
function diff(before: Array<{ id: string }>, after: Array<{ id: string }>) {
  const old = new Map(before.map((x) => [x.id, JSON.stringify(x)]));
  const kept = new Set(after.map((x) => x.id));
  return {
    changed: after.filter((x) => old.get(x.id) !== JSON.stringify(x)),
    removed: before.filter((x) => !kept.has(x.id)).map((x) => x.id),
  };
}

const UPSERT = 'resolution=merge-duplicates,return=minimal';

/** Write only the rows that differ, so parallel requests do not overwrite each other. */
export async function saveToSupabase(before: PersistedStore, after: PersistedStore): Promise<void> {
  for (const table of RECORD_TABLES) {
    const { changed, removed } = diff(before[table], after[table]);
    if (changed.length) await rest('POST', table, changed.map((x) => mapKeys(x, toSnake)), UPSERT);
    for (const id of removed) await rest('DELETE', `${table}?id=eq.${encodeURIComponent(id)}`);
  }
  const products = diff(before.products, after.products);
  const overrides = [
    ...products.changed.map((p) => ({ id: p.id, deleted: false, data: p })),
    ...products.removed.map((id) => ({ id, deleted: true, data: null })),
  ];
  if (overrides.length) await rest('POST', 'product_overrides', overrides, UPSERT);
  const settings = SETTINGS.filter((k) => JSON.stringify(before[k]) !== JSON.stringify(after[k])).map((k) => ({
    key: k,
    value: after[k],
  }));
  if (settings.length) await rest('POST', 'settings', settings, UPSERT);
}
