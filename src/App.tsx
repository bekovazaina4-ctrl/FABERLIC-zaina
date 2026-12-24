import { Bot } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { AiChatWidget } from './components/AiChatWidget';
import { CartDrawer } from './components/CartDrawer';
import { ConsultModal } from './components/ConsultModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NewsTicker } from './components/NewsTicker';
import { ProductDetailModal } from './components/ProductDetailModal';
import { DEFAULT_CATALOG_LINKS } from './constants';
import { TRANSLATIONS } from './i18n/translations';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { BusinessPage } from './pages/BusinessPage';
import { CatalogPage } from './pages/CatalogPage';
import { ContactsPage } from './pages/ContactsPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { ReviewsPage } from './pages/ReviewsPage';
import {
  BootstrapResponse,
  CartItem,
  CatalogLanguageLinks,
  CustomerReview,
  LanguageCode,
  LiveCatalog,
  PageRoute,
  Product,
  PublicTelegramInfo,
} from './types';

const VALID_PAGES = new Set<PageRoute>([
  'home',
  'catalog',
  'about',
  'business',
  'reviews',
  'faq',
  'contacts',
  'admin',
]);

function readPageFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '') as PageRoute;
  return VALID_PAGES.has(raw) ? raw : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(readPageFromHash);
  const [language, setLanguage] = useState<LanguageCode>('ru');

  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [telegram, setTelegram] = useState<PublicTelegramInfo>({
    enabled: false,
    botUsername: '',
    botUrl: '',
  });
  const [catalogLinks, setCatalogLinks] = useState<CatalogLanguageLinks>({
    ...DEFAULT_CATALOG_LINKS,
  });
  const [officialCatalogs, setOfficialCatalogs] = useState<LiveCatalog[] | null>(null);
  const [adminClaimed, setAdminClaimed] = useState(false);
  const [envPasscodeActive, setEnvPasscodeActive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('faberlic_cart_v1');
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [consultOpen, setConsultOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const t = TRANSLATIONS[language];

  const loadBootstrap = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const res = await fetch('/api/bootstrap');
      if (!res.ok) throw new Error('Bootstrap failed');
      const data = (await res.json()) as BootstrapResponse;
      setProducts(data.products);
      setOfficialCatalogs(data.officialCatalogs ?? null);
      // Корзина могла сохраниться с ценами прошлого каталога
      setCart((prev) =>
        prev.flatMap((item) => {
          const fresh = data.products.find((p) => p.id === item.product.id);
          return fresh ? [{ ...item, product: fresh }] : [];
        })
      );
      setReviews(data.reviews);
      setTelegram(data.telegram);
      if (data.catalogLinks) {
        setCatalogLinks({ ...DEFAULT_CATALOG_LINKS, ...data.catalogLinks });
      }
      setAdminClaimed(data.adminClaimed);
      setEnvPasscodeActive(data.envPasscodeActive);
    } catch {
      setLoadError('Не удалось загрузить данные каталога. Пожалуйста, обновите страницу.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBootstrap();
  }, [loadBootstrap]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem('faberlic_cart_v1', JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(readPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : `#${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAddToCart = useCallback((product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, product, quantity: Math.min(99, i.quantity + quantity) }
            : i
        );
      }
      return [...prev, { product, quantity }];
    });
  }, []);

  const handleUpdateQty = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const handleRemoveFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#1C1917]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <NewsTicker language={language} />
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        language={language}
        onLanguageChange={setLanguage}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        t={t}
      />

      <main className="flex-1">
        {loading ? (
          <div className="mx-auto max-w-[1200px] px-4 md:px-6 py-16">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-4 py-8">
                <div className="h-4 w-48 bg-[#EFE8D8]" />
                <div className="h-12 w-full bg-[#EFE8D8]" />
                <div className="h-20 w-5/6 bg-[#EFE8D8]" />
              </div>
              <div className="lg:col-span-6 h-80 bg-[#EFE8D8]" />
            </div>
          </div>
        ) : loadError ? (
          <div className="mx-auto max-w-lg px-4 py-20 text-center space-y-4">
            <p className="text-sm text-[#57534E]">{loadError}</p>
            <button
              type="button"
              onClick={loadBootstrap}
              className="h-10 bg-[#9A732C] px-6 text-xs font-semibold text-white"
            >
              Повторить
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentPage}-${language}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentPage === 'home' && (
                <HomePage
                  t={t}
                  language={language}
                  products={products}
                  officialCatalogs={officialCatalogs}
                  onNavigate={navigate}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onOpenDetail={setSelectedProduct}
                />
              )}
              {currentPage === 'catalog' && (
                <CatalogPage
                  t={t}
                  language={language}
                  products={products}
                  catalogLinks={catalogLinks}
                  officialCatalogs={officialCatalogs}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onOpenDetail={setSelectedProduct}
                />
              )}
              {currentPage === 'about' && <AboutPage t={t} language={language} onNavigate={navigate} />}
              {currentPage === 'business' && <BusinessPage t={t} />}
              {currentPage === 'reviews' && (
                <ReviewsPage
                  t={t}
                  reviews={reviews}
                  onReviewAdded={(rev) => setReviews((prev) => [rev, ...prev])}
                />
              )}
              {currentPage === 'faq' && <FaqPage t={t} onNavigate={navigate} />}
              {currentPage === 'contacts' && (
                <ContactsPage
                  t={t}
                  language={language}
                  telegram={telegram}
                  onNavigate={navigate}
                />
              )}
              {currentPage === 'admin' && (
                <AdminPage
                  t={t}
                  adminClaimed={adminClaimed}
                  envPasscodeActive={envPasscodeActive}
                  onAdminClaimed={() => setAdminClaimed(true)}
                  onProductsChanged={setProducts}
                  onReviewsChanged={setReviews}
                  onTelegramChanged={setTelegram}
                  onCatalogLinksChanged={setCatalogLinks}
                />
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      <Footer
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        onNavigate={navigate}
        telegram={telegram}
        onOpenConsultModal={() => setConsultOpen(true)}
      />

      {/* Quick AI Consultant button (mobile & desktop) */}
      {!aiChatOpen && (
        <button
          type="button"
          onClick={() => setAiChatOpen(true)}
          aria-label={t.aiChat.title}
          className="inline-flex fixed bottom-4 right-4 md:bottom-6 md:right-6 z-30 h-11 items-center gap-2 bg-[#1C1917] px-4 md:px-5 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(28,25,23,0.18)] transition-colors hover:bg-[#9A732C]"
        >
          <Bot className="h-4 w-4 text-[#D4B475]" />
          <span>{t.aiChat.buttonLabel}</span>
        </button>
      )}

      <ProductDetailModal
        product={selectedProduct}
        t={t}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
        onClearCart={() => setCart([])}
        t={t}
        language={language}
      />

      <ConsultModal
        open={consultOpen}
        onClose={() => setConsultOpen(false)}
        telegram={telegram}
        t={t}
        onNavigate={navigate}
        onOpenAiChat={() => setAiChatOpen(true)}
      />

      <AiChatWidget
        open={aiChatOpen}
        onClose={() => setAiChatOpen(false)}
        t={t}
        language={language}
      />
    </div>
  );
}
