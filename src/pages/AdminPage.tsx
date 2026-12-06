import { BookOpen, CheckCircle2, ExternalLink, Lock, Plus, Send, Trash2 } from 'lucide-react';
import { FormEvent, useCallback, useEffect, useState } from 'react';
import { DEFAULT_CATALOG_LINKS, IMAGE_PRESETS } from '../constants';
import { LANGUAGES, TranslationBundle } from '../i18n/translations';
import {
  AdminTelegramSettings,
  CatalogLanguageLinks,
  ConsultantApplication,
  ConsultationRequest,
  CustomerReview,
  LanguageCode,
  OrderRecord,
  Product,
  ProductCategory,
  PublicTelegramInfo,
} from '../types';

interface AdminPageProps {
  t: TranslationBundle;
  adminClaimed: boolean;
  envPasscodeActive: boolean;
  onAdminClaimed: () => void;
  onProductsChanged: (products: Product[]) => void;
  onReviewsChanged: (reviews: CustomerReview[]) => void;
  onTelegramChanged: (tg: PublicTelegramInfo) => void;
  onCatalogLinksChanged: (links: CatalogLanguageLinks) => void;
}

type AdminTab = 'products' | 'catalogs' | 'orders' | 'consultants' | 'reviews' | 'telegram';

export function AdminPage({
  t,
  adminClaimed,
  envPasscodeActive,
  onAdminClaimed,
  onProductsChanged,
  onReviewsChanged,
  onTelegramChanged,
  onCatalogLinksChanged,
}: AdminPageProps) {
  const [token, setToken] = useState<string | null>(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [consultants, setConsultants] = useState<ConsultantApplication[]>([]);
  const [consultations, setConsultations] = useState<ConsultationRequest[]>([]);
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [telegram, setTelegram] = useState<AdminTelegramSettings>({
    enabled: false,
    botUsername: '',
    adminChatId: '',
    hasToken: false,
    maskedToken: '',
    webhookSecret: '',
  });

  // New product form
  const [newName, setNewName] = useState('');
  const [newArticle, setNewArticle] = useState('');
  const [newCategory, setNewCategory] = useState<ProductCategory>('skincare');
  const [newSeries, setNewSeries] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newVolume, setNewVolume] = useState('');
  const [newImage, setNewImage] = useState(IMAGE_PRESETS[0].url);
  const [newDescription, setNewDescription] = useState('');

  // Telegram edit form
  const [tgTokenInput, setTgTokenInput] = useState('');
  const [tgUsernameInput, setTgUsernameInput] = useState('');
  const [tgChatIdInput, setTgChatIdInput] = useState('');
  const [tgEnabledInput, setTgEnabledInput] = useState(false);
  const [tgStatusMsg, setTgStatusMsg] = useState('');
  const [tgErrorMsg, setTgErrorMsg] = useState('');
  const [tgVerifying, setTgVerifying] = useState(false);

  const [actionMsg, setActionMsg] = useState('');
  const [catalogLinksDraft, setCatalogLinksDraft] = useState<CatalogLanguageLinks>({
    ...DEFAULT_CATALOG_LINKS,
  });
  const [catalogLinksErr, setCatalogLinksErr] = useState('');

  const loadDashboard = useCallback(
    async (bearer: string) => {
      const res = await fetch('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${bearer}` },
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (!res.ok) return;
      const data = await res.json();
      setProducts(data.products);
      setOrders(data.orders);
      setConsultants(data.consultants);
      setConsultations(data.consultations);
      setReviews(data.reviews);
      setTelegram(data.telegram);
      if (data.catalogLinks) {
        setCatalogLinksDraft(data.catalogLinks);
        onCatalogLinksChanged(data.catalogLinks);
      }
      setTgUsernameInput(data.telegram.botUsername || '');
      setTgChatIdInput(data.telegram.adminChatId || '');
      setTgEnabledInput(Boolean(data.telegram.enabled));
      onProductsChanged(data.products);
      onReviewsChanged(data.reviews.filter((r: CustomerReview) => r.status === 'published'));
    },
    [onCatalogLinksChanged, onProductsChanged, onReviewsChanged]
  );

  useEffect(() => {
    if (token) {
      loadDashboard(token);
    }
  }, [token, loadDashboard]);

  const handleAuth = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const endpoint = adminClaimed ? '/api/admin/login' : '/api/admin/claim';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Ошибка входа.');
      } else {
        setToken(data.token);
        setPasscodeInput('');
        if (!adminClaimed) onAdminClaimed();
      }
    } catch {
      setAuthError('Ошибка соединения с сервером.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleCreateProduct = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setActionMsg('');
    const res = await fetch('/api/admin/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: newName,
        article: newArticle,
        category: newCategory,
        series: newSeries || 'Faberlic',
        price: Number(newPrice),
        volume: newVolume,
        image: newImage,
        description: newDescription,
        inStock: true,
        featured: false,
      }),
    });
    if (res.ok) {
      setNewName('');
      setNewArticle('');
      setNewSeries('');
      setNewPrice('');
      setNewVolume('');
      setNewDescription('');
      setActionMsg('Товар добавлен в каталог.');
      await loadDashboard(token);
    }
  };

  const handleUpdateProduct = async (product: Product, patch: Partial<Product>) => {
    if (!token) return;
    const res = await fetch(`/api/admin/products/${product.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      setActionMsg(`Обновлено: ${product.name}`);
      await loadDashboard(token);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!token) return;
    const res = await fetch(`/api/admin/products/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      await loadDashboard(token);
    }
  };

  const handleOrderStatus = async (id: string, status: OrderRecord['status']) => {
    if (!token) return;
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await loadDashboard(token);
    }
  };

  const handleReviewAction = async (id: string, action: 'publish' | 'hide' | 'delete') => {
    if (!token) return;
    if (action === 'delete') {
      await fetch(`/api/admin/reviews/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
    } else {
      await fetch(`/api/admin/reviews/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: action === 'publish' ? 'published' : 'pending' }),
      });
    }
    await loadDashboard(token);
  };

  const handleSaveCatalogLinks = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setCatalogLinksErr('');
    setActionMsg('');
    const res = await fetch('/api/admin/catalog-links', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(catalogLinksDraft),
    });
    const data = await res.json();
    if (!res.ok) {
      setCatalogLinksErr(data.error || 'Не удалось сохранить ссылки.');
    } else {
      setCatalogLinksDraft(data.catalogLinks);
      onCatalogLinksChanged(data.catalogLinks);
      setActionMsg('Ссылки на каталоги для всех 5 языков сохранены.');
    }
  };

  const handleSaveTelegram = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setTgStatusMsg('');
    setTgErrorMsg('');
    const res = await fetch('/api/admin/telegram', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        botToken: tgTokenInput.trim(),
        botUsername: tgUsernameInput.trim(),
        adminChatId: tgChatIdInput.trim(),
        enabled: tgEnabledInput,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setTgErrorMsg(data.error || 'Не удалось сохранить настройки.');
    } else {
      setTelegram(data.telegram);
      onTelegramChanged(data.publicTelegram);
      setTgTokenInput('');
      setTgStatusMsg('Настройки Telegram Bot API сохранены.');
    }
  };

  const handleVerifyTelegram = async (sendTest: boolean) => {
    if (!token) return;
    setTgStatusMsg('');
    setTgErrorMsg('');
    setTgVerifying(true);
    try {
      const res = await fetch('/api/admin/telegram/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          botToken: tgTokenInput.trim() || undefined,
          adminChatId: tgChatIdInput.trim() || undefined,
          sendTest,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setTgErrorMsg(data.error || 'Проверка не пройдена.');
      } else {
        if (data.botUsername && !tgUsernameInput) {
          setTgUsernameInput(data.botUsername);
        }
        setTgStatusMsg(
          `Подключение подтверждено: @${data.botUsername || 'бот'} (${data.botName}).${
            sendTest ? ' Тестовое сообщение отправлено.' : ''
          }`
        );
      }
    } catch {
      setTgErrorMsg('Ошибка сети при обращении к Telegram API.');
    } finally {
      setTgVerifying(false);
    }
  };

  if (!token) {
    return (
      <section className="mx-auto max-w-md px-4 py-16">
        <div className="border border-[#E6DEC8] bg-white p-8 space-y-5">
          <div className="flex items-center gap-3 text-[#9A732C]">
            <Lock className="h-5 w-5" />
            <span className="text-xs font-semibold tracking-wider">FABERLIC ADMIN</span>
          </div>

          <h1 className="font-display text-3xl font-semibold text-[#1C1917]">
            {adminClaimed ? 'Вход в Админ-панель' : 'Первичная настройка пароля администратора'}
          </h1>

          <p className="text-sm leading-relaxed text-[#57534E]">
            {adminClaimed
              ? envPasscodeActive
                ? 'Введите пароль администратора из настроек сервера (ADMIN_PASSCODE).'
                : 'Введите пароль администратора для управления товарами, ценами, заказами и Telegram Bot API.'
              : 'Задайте надёжный пароль администратора (от 6 символов) для защиты панели управления.'}
          </p>

          <form onSubmit={handleAuth} className="space-y-4">
            <input
              type="password"
              required
              minLength={adminClaimed ? 1 : 6}
              value={passcodeInput}
              onChange={(e) => setPasscodeInput(e.target.value)}
              placeholder="Пароль администратора"
              className="h-11 w-full border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm focus:border-[#9A732C] focus:outline-none"
            />
            {authError && (
              <div className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
                {authError}
              </div>
            )}
            <button
              type="submit"
              disabled={authLoading}
              className="h-11 w-full bg-[#1C1917] text-xs font-semibold text-white hover:bg-[#9A732C] transition-colors disabled:opacity-60"
            >
              {adminClaimed ? 'Войти' : 'Сохранить пароль и войти'}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1200px] px-4 md:px-6 py-10 md:py-14 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E6DEC8] pb-6">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-semibold text-[#1C1917]">
            {t.nav.admin}
          </h1>
          <p className="mt-1 text-sm text-[#57534E]">
            Управление товарами, ценами, заказами, консультантами и Telegram Bot API.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setToken(null)}
          className="h-10 border border-[#E6DEC8] bg-white px-4 text-xs font-semibold text-[#1C1917] hover:bg-[#F5F0E8]"
        >
          Выйти
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'products', label: `Товары и цены (${products.length})` },
            { id: 'catalogs', label: 'Каталоги (5 языков)' },
            { id: 'orders', label: `Заказы (${orders.length})` },
            {
              id: 'consultants',
              label: `Консультанты и заявки (${consultants.length + consultations.length})`,
            },
            { id: 'reviews', label: `Отзывы (${reviews.length})` },
            { id: 'telegram', label: 'Telegram Bot API' },
          ] as Array<{ id: AdminTab; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`h-10 px-4 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
              activeTab === tab.id
                ? 'border-[#1C1917] bg-[#1C1917] text-white'
                : 'border-[#E6DEC8] bg-white text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {actionMsg && (
        <div className="flex items-center gap-2 border border-[#9A732C] bg-[#F5F0E8] px-4 py-3 text-xs font-medium text-[#1C1917]">
          <CheckCircle2 className="h-4 w-4 text-[#9A732C]" />
          <span>{actionMsg}</span>
        </div>
      )}

      {/* TAB 1: PRODUCTS & PRICES */}
      {activeTab === 'products' && (
        <div className="space-y-8">
          <form
            onSubmit={handleCreateProduct}
            className="border border-[#E6DEC8] bg-white p-6 space-y-4"
          >
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] flex items-center gap-2">
              <Plus className="h-4 w-4 text-[#9A732C]" />
              <span>Добавить новый товар</span>
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <input
                type="text"
                required
                placeholder="Название товара *"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="h-10 border border-[#E6DEC8] bg-[#FDFBF7] px-3 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Артикул (напр. 5796) *"
                value={newArticle}
                onChange={(e) => setNewArticle(e.target.value)}
                className="h-10 border border-[#E6DEC8] bg-[#FDFBF7] px-3 text-sm"
              />
              <input
                type="number"
                required
                min={0}
                placeholder="Цена в сомах *"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                className="h-10 border border-[#E6DEC8] bg-[#FDFBF7] px-3 text-sm tabular-nums"
              />
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as ProductCategory)}
                className="h-10 border border-[#E6DEC8] bg-[#FDFBF7] px-3 text-sm"
              >
                {(
                  [
                    'skincare',
                    'cosmetics',
                    'perfumery',
                    'supplements',
                    'clothing',
                    'accessories',
                    'home',
                  ] as ProductCategory[]
                ).map((cat) => (
                  <option key={cat} value={cat}>
                    {t.categories[cat]}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Серия (напр. Global Oxygen)"
                value={newSeries}
                onChange={(e) => setNewSeries(e.target.value)}
                className="h-10 border border-[#E6DEC8] bg-[#FDFBF7] px-3 text-sm"
              />
              <input
                type="text"
                placeholder="Объём / формат (напр. 50 мл)"
                value={newVolume}
                onChange={(e) => setNewVolume(e.target.value)}
                className="h-10 border border-[#E6DEC8] bg-[#FDFBF7] px-3 text-sm"
              />
              <select
                value={newImage}
                onChange={(e) => setNewImage(e.target.value)}
                className="h-10 border border-[#E6DEC8] bg-[#FDFBF7] px-3 text-sm md:col-span-3"
              >
                {IMAGE_PRESETS.map((preset) => (
                  <option key={preset.url} value={preset.url}>
                    Фото: {preset.label}
                  </option>
                ))}
              </select>
              <textarea
                rows={2}
                placeholder="Описание товара"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                className="border border-[#E6DEC8] bg-[#FDFBF7] p-3 text-sm md:col-span-3"
              />
            </div>
            <button
              type="submit"
              className="h-10 bg-[#9A732C] px-6 text-xs font-semibold text-white hover:bg-[#7D5C21]"
            >
              Добавить товар
            </button>
          </form>

          <div className="border border-[#E6DEC8] bg-white overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E6DEC8] bg-[#F5F0E8] text-xs text-[#57534E]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Артикул</th>
                  <th className="px-4 py-3 font-semibold">Товар</th>
                  <th className="px-4 py-3 font-semibold">Категория</th>
                  <th className="px-4 py-3 font-semibold">Цена (сом)</th>
                  <th className="px-4 py-3 font-semibold">Наличие</th>
                  <th className="px-4 py-3 font-semibold">Хит</th>
                  <th className="px-4 py-3 font-semibold">Удалить</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAE0]">
                {products.map((prod) => (
                  <ProductAdminRow
                    key={prod.id}
                    product={prod}
                    t={t}
                    onUpdate={handleUpdateProduct}
                    onDelete={handleDeleteProduct}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 1B: CATALOG LINKS (5 LANGUAGES) */}
      {activeTab === 'catalogs' && (
        <div className="border border-[#E6DEC8] bg-white p-8 space-y-6 max-w-2xl">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#9A732C]" />
              <span>Ссылки на официальные каталоги (5 языков)</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              Укажите прямые ссылки на актуальные онлайн-каталоги FABERLIC для каждого языка. Они
              привязаны к интерактивному журналу-каталогу на сайте.
            </p>
          </div>

          <form onSubmit={handleSaveCatalogLinks} className="space-y-4">
            {LANGUAGES.map((lang) => (
              <div key={lang.code} className="space-y-1">
                <label className="block text-xs font-medium text-[#57534E]">
                  {lang.label} · {lang.nativeName}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="url"
                    required
                    value={catalogLinksDraft[lang.code]}
                    onChange={(e) =>
                      setCatalogLinksDraft((prev) => ({
                        ...prev,
                        [lang.code as LanguageCode]: e.target.value,
                      }))
                    }
                    placeholder={`https://faberlic.com/${lang.code}`}
                    className="h-10 flex-1 border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm focus:border-[#9A732C] focus:outline-none"
                  />
                  <a
                    href={catalogLinksDraft[lang.code]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#E6DEC8] bg-white text-[#9A732C] hover:border-[#9A732C]"
                    title="Открыть ссылку"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}

            {catalogLinksErr && (
              <div className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
                {catalogLinksErr}
              </div>
            )}

            <button
              type="submit"
              className="h-11 bg-[#9A732C] px-6 text-xs font-semibold text-white hover:bg-[#7D5C21]"
            >
              Сохранить ссылки каталогов
            </button>
          </form>
        </div>
      )}

      {/* TAB 2: ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="border border-[#E6DEC8] bg-white p-8 text-center text-sm text-[#57534E]">
              Заказов с сайта пока нет.
            </div>
          ) : (
            orders.map((ord) => (
              <div key={ord.id} className="border border-[#E6DEC8] bg-white p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="font-display text-xl font-semibold text-[#1C1917] tabular-nums">
                      #{ord.orderNumber}
                    </span>
                    <span className="ml-3 text-xs text-[#57534E] tabular-nums">
                      {new Date(ord.createdAt).toLocaleString('ru-RU')}
                    </span>
                  </div>
                  <select
                    value={ord.status}
                    onChange={(e) =>
                      handleOrderStatus(ord.id, e.target.value as OrderRecord['status'])
                    }
                    className="h-9 border border-[#E6DEC8] bg-[#FDFBF7] px-3 text-xs font-medium"
                  >
                    <option value="new">Новый</option>
                    <option value="confirmed">Подтверждён</option>
                    <option value="delivered">Доставлен</option>
                  </select>
                </div>

                <div className="text-sm text-[#57534E]">
                  <strong className="text-[#1C1917]">{ord.customerName}</strong> · {ord.phone} ·{' '}
                  {ord.city} {ord.address ? `(${ord.address})` : ''}
                </div>

                <ul className="text-xs text-[#1C1917] space-y-1 border-t border-[#F0EAE0] pt-3">
                  {ord.items.map((item) => (
                    <li key={item.productId} className="flex justify-between tabular-nums">
                      <span>
                        {item.name} (арт. {item.article}) × {item.quantity}
                      </span>
                      <span>{(item.price * item.quantity).toLocaleString('ru-RU')} сом</span>
                    </li>
                  ))}
                </ul>

                <div className="flex justify-end border-t border-[#F0EAE0] pt-2 text-sm font-semibold tabular-nums">
                  Итого: {ord.totalAmount.toLocaleString('ru-RU')} сом
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: CONSULTANTS & CONSULTATIONS */}
      {activeTab === 'consultants' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
              Заявки на регистрацию ({consultants.length})
            </h2>
            {consultants.length === 0 ? (
              <div className="border border-[#E6DEC8] bg-white p-6 text-sm text-[#57534E]">
                Заявок пока нет.
              </div>
            ) : (
              consultants.map((c) => (
                <div key={c.id} className="border border-[#E6DEC8] bg-white p-5 space-y-1.5 text-sm">
                  <div className="font-semibold text-[#1C1917]">{c.fullName}</div>
                  <div className="text-xs text-[#57534E] tabular-nums">
                    {c.phone} · {c.country}, {c.city}
                  </div>
                  {c.email && <div className="text-xs text-[#57534E]">{c.email}</div>}
                  {c.comment && <p className="text-xs text-[#1C1917] pt-1">{c.comment}</p>}
                </div>
              ))
            )}
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
              Запросы на консультацию ({consultations.length})
            </h2>
            {consultations.length === 0 ? (
              <div className="border border-[#E6DEC8] bg-white p-6 text-sm text-[#57534E]">
                Обращений пока нет.
              </div>
            ) : (
              consultations.map((m) => (
                <div key={m.id} className="border border-[#E6DEC8] bg-white p-5 space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="font-semibold text-[#1C1917]">{m.name}</span>
                    <span className="text-xs text-[#9A732C]">{m.topic}</span>
                  </div>
                  <div className="text-xs text-[#57534E] tabular-nums">{m.phone}</div>
                  {m.message && <p className="text-xs text-[#1C1917] pt-1">{m.message}</p>}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 4: REVIEWS */}
      {activeTab === 'reviews' && (
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <div className="border border-[#E6DEC8] bg-white p-8 text-center text-sm text-[#57534E]">
              Отзывов пока нет.
            </div>
          ) : (
            reviews.map((rev) => (
              <div
                key={rev.id}
                className="border border-[#E6DEC8] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="text-sm font-semibold text-[#1C1917]">
                    {rev.authorName} · {rev.rating}/5 {rev.productTitle ? `(${rev.productTitle})` : ''}
                  </div>
                  <p className="mt-1 text-sm text-[#57534E]">{rev.text}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      handleReviewAction(rev.id, rev.status === 'published' ? 'hide' : 'publish')
                    }
                    className="h-9 border border-[#E6DEC8] px-3 text-xs font-medium"
                  >
                    {rev.status === 'published' ? 'Скрыть' : 'Опубликовать'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleReviewAction(rev.id, 'delete')}
                    className="h-9 border border-red-200 px-3 text-xs text-red-700"
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 5: TELEGRAM BOT API */}
      {activeTab === 'telegram' && (
        <div className="border border-[#E6DEC8] bg-white p-8 space-y-6 max-w-2xl">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] flex items-center gap-2">
              <Send className="h-5 w-5 text-[#9A732C]" />
              <span>Подключение Telegram Bot API</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              Укажите токен бота от <strong>@BotFather</strong>, имя бота и Chat ID администратора.
              После подключения кнопка Telegram на сайте откроет вашего бота, а новые заказы и
              заявки будут автоматически отправляться в Telegram.
            </p>
          </div>

          <form onSubmit={handleSaveTelegram} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1">
                Telegram Bot Token{' '}
                {telegram.hasToken && `(сохранён: ${telegram.maskedToken})`}
              </label>
              <input
                type="password"
                value={tgTokenInput}
                onChange={(e) => setTgTokenInput(e.target.value)}
                placeholder={
                  telegram.hasToken
                    ? 'Оставьте пустым, чтобы сохранить текущий токен'
                    : '123456789:AAH...'
                }
                className="h-11 w-full border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1">
                  Username бота (без @)
                </label>
                <input
                  type="text"
                  value={tgUsernameInput}
                  onChange={(e) => setTgUsernameInput(e.target.value)}
                  placeholder="faberlic_kg_bot"
                  className="h-11 w-full border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1">
                  Admin Chat ID (для уведомлений)
                </label>
                <input
                  type="text"
                  value={tgChatIdInput}
                  onChange={(e) => setTgChatIdInput(e.target.value)}
                  placeholder="123456789"
                  className="h-11 w-full border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm tabular-nums"
                />
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-sm text-[#1C1917]">
              <input
                type="checkbox"
                checked={tgEnabledInput}
                onChange={(e) => setTgEnabledInput(e.target.checked)}
                className="h-4 w-4 accent-[#9A732C]"
              />
              <span>Включить интеграцию Telegram Bot API на сайте</span>
            </label>

            {tgErrorMsg && (
              <div className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
                {tgErrorMsg}
              </div>
            )}
            {tgStatusMsg && (
              <div className="text-xs text-[#1C1917] bg-[#F5F0E8] border border-[#9A732C] px-3 py-2">
                {tgStatusMsg}
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="h-11 bg-[#9A732C] px-6 text-xs font-semibold text-white hover:bg-[#7D5C21]"
              >
                Сохранить настройки
              </button>
              <button
                type="button"
                disabled={tgVerifying}
                onClick={() => handleVerifyTelegram(false)}
                className="h-11 border border-[#1C1917] bg-white px-5 text-xs font-semibold text-[#1C1917] hover:bg-[#F5F0E8]"
              >
                Проверить токен (getMe)
              </button>
              <button
                type="button"
                disabled={tgVerifying}
                onClick={() => handleVerifyTelegram(true)}
                className="h-11 border border-[#E6DEC8] bg-[#F5F0E8] px-5 text-xs font-semibold text-[#1C1917]"
              >
                Отправить тест в Chat ID
              </button>
            </div>
          </form>

          <div className="border-t border-[#E6DEC8] pt-4 text-xs text-[#57534E] space-y-1">
            <div className="font-semibold text-[#1C1917]">Webhook для ответов на команды бота:</div>
            <code className="block bg-[#F5F0E8] p-2.5 text-[11px] break-all">
              {`${window.location.origin}/api/telegram/webhook/${telegram.webhookSecret}`}
            </code>
          </div>
        </div>
      )}
    </section>
  );
}

function ProductAdminRow({
  product,
  t,
  onUpdate,
  onDelete,
}: {
  product: Product;
  t: TranslationBundle;
  onUpdate: (p: Product, patch: Partial<Product>) => void;
  onDelete: (id: string) => void;
}) {
  const [priceDraft, setPriceDraft] = useState(String(product.price));

  return (
    <tr>
      <td className="px-4 py-3 text-xs text-[#57534E] tabular-nums">{product.article}</td>
      <td className="px-4 py-3 font-medium text-[#1C1917] min-w-[220px]">{product.name}</td>
      <td className="px-4 py-3 text-xs text-[#57534E]">{t.categories[product.category]}</td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-1.5">
          <input
            type="number"
            min={0}
            value={priceDraft}
            onChange={(e) => setPriceDraft(e.target.value)}
            className="h-8 w-24 border border-[#E6DEC8] px-2 text-xs tabular-nums"
          />
          <button
            type="button"
            onClick={() => onUpdate(product, { price: Number(priceDraft) || 0 })}
            className="h-8 bg-[#1C1917] px-2.5 text-[11px] font-medium text-white hover:bg-[#9A732C]"
          >
            Ок
          </button>
        </div>
      </td>
      <td className="px-4 py-3">
        <button
          type="button"
          onClick={() => onUpdate(product, { inStock: !product.inStock })}
          className={`h-8 px-2.5 text-xs border ${
            product.inStock
              ? 'border-[#9A732C] text-[#9A732C]'
              : 'border-[#E6DEC8] text-[#57534E]'
          }`}
        >
          {product.inStock ? 'В наличии' : 'Нет'}
        </button>
      </td>
      <td className="px-4 py-3">
        <button
          type="button"
          onClick={() => onUpdate(product, { featured: !product.featured })}
          className={`h-8 px-2.5 text-xs border ${
            product.featured
              ? 'border-[#1C1917] bg-[#1C1917] text-white'
              : 'border-[#E6DEC8] text-[#57534E]'
          }`}
        >
          {product.featured ? 'Да' : 'Нет'}
        </button>
      </td>
      <td className="px-4 py-3">
        <button
          type="button"
          onClick={() => onDelete(product.id)}
          aria-label="Удалить товар"
          className="flex h-8 w-8 items-center justify-center text-[#57534E] hover:text-red-700"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </td>
    </tr>
  );
}
