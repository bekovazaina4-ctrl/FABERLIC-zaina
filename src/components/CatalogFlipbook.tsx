import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  ShoppingBag,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { KeyboardEvent, useEffect, useMemo, useState } from 'react';
import {
  CATEGORY_IMAGES,
  DEFAULT_CATALOG_LINKS,
  HERO_IMAGE,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
  withSponsor,
} from '../constants';
import { LANGUAGES, TranslationBundle } from '../i18n/translations';
import {
  CatalogLanguageLinks,
  LanguageCode,
  Product,
  ProductCategory,
} from '../types';

interface CatalogFlipbookProps {
  t: TranslationBundle;
  language: LanguageCode;
  products: Product[];
  catalogLinks: CatalogLanguageLinks;
  onAddToCart: (product: Product) => void;
  onOpenDetail: (product: Product) => void;
  onScrollToGrid?: () => void;
}

const ORDERED_CATEGORIES: ProductCategory[] = [
  'skincare',
  'perfumery',
  'cosmetics',
  'supplements',
  'clothing',
  'accessories',
  'home',
];

type SpreadItem =
  | { type: 'cover' }
  | { type: 'category'; category: ProductCategory; items: Product[]; chapterNum: string }
  | { type: 'back' };

export function CatalogFlipbook({
  t,
  language,
  products,
  catalogLinks,
  onAddToCart,
  onOpenDetail,
  onScrollToGrid,
}: CatalogFlipbookProps) {
  const [editionLang, setEditionLang] = useState<LanguageCode>(language);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    setEditionLang(language);
  }, [language]);

  const spreads = useMemo<SpreadItem[]>(() => {
    const pages: SpreadItem[] = [{ type: 'cover' }];
    let chapterCounter = 1;
    for (const category of ORDERED_CATEGORIES) {
      const catItems = products.filter((p) => p.category === category);
      if (catItems.length > 0) {
        chapterCounter += 1;
        pages.push({
          type: 'category',
          category,
          items: catItems,
          chapterNum: String(chapterCounter).padStart(2, '0'),
        });
      }
    }
    pages.push({ type: 'back' });
    return pages;
  }, [products]);

  const safeIndex = Math.min(spreadIndex, Math.max(0, spreads.length - 1));
  const currentSpread = spreads[safeIndex];

  const goTo = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= spreads.length || nextIdx === safeIndex) return;
    setDirection(nextIdx > safeIndex ? 1 : -1);
    setSpreadIndex(nextIdx);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(safeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(safeIndex - 1);
    }
  };

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product);
    setAddedId(product.id);
    window.setTimeout(() => setAddedId((cur) => (cur === product.id ? null : cur)), 1100);
  };

  const activeOfficialUrl =
    catalogLinks[editionLang] || DEFAULT_CATALOG_LINKS[editionLang] || 'https://faberlic.com';
  const activeLangMeta = LANGUAGES.find((l) => l.code === editionLang) || LANGUAGES[0];

  return (
    <div
      className="border border-[#E6DEC8] bg-[#F5F0E8] p-5 md:p-8 focus:outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={t.flipbook.title}
    >
      {/* Top Header + All 5 Language Catalog Links */}
      <div className="flex flex-col gap-5 border-b border-[#E6DEC8] pb-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#9A732C]">
              <BookOpen className="h-4 w-4" />
              <span>{t.flipbook.kicker}</span>
            </div>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-semibold text-[#1C1917] leading-tight">
              {t.flipbook.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{t.flipbook.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={withSponsor(activeOfficialUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 bg-[#9A732C] px-5 text-xs font-semibold text-white hover:bg-[#7D5C21] transition-colors whitespace-nowrap"
            >
              <span>
                {t.flipbook.openOfficial} ({activeLangMeta.label})
              </span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            {onScrollToGrid && (
              <button
                type="button"
                onClick={onScrollToGrid}
                className="inline-flex h-11 items-center border border-[#E6DEC8] bg-white px-4 text-xs font-medium text-[#1C1917] hover:border-[#9A732C] transition-colors whitespace-nowrap"
              >
                {t.flipbook.quickJumpToGrid}
              </button>
            )}
          </div>
        </div>

        {/* All 5 Languages Official Catalog Selector & Direct Links */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <span className="text-xs font-medium text-[#57534E] shrink-0">
            {t.flipbook.allLangsHeading}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {LANGUAGES.map((lang) => {
              const url = catalogLinks[lang.code] || DEFAULT_CATALOG_LINKS[lang.code];
              const isSelected = editionLang === lang.code;
              return (
                <div key={lang.code} className="inline-flex items-stretch">
                  <button
                    type="button"
                    onClick={() => setEditionLang(lang.code)}
                    className={`h-9 px-3 text-xs font-semibold border transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'border-[#1C1917] bg-[#1C1917] text-white'
                        : 'border-[#E6DEC8] bg-white text-[#1C1917] hover:border-[#9A732C]'
                    }`}
                  >
                    {lang.label} · {lang.nativeName}
                  </button>
                  <a
                    href={withSponsor(url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${t.flipbook.openOfficial}: ${lang.nativeName}`}
                    aria-label={`${t.flipbook.openOfficial} (${lang.nativeName})`}
                    className={`inline-flex h-9 w-9 items-center justify-center border border-l-0 transition-colors ${
                      isSelected
                        ? 'border-[#1C1917] bg-[#9A732C] text-white hover:bg-[#7D5C21]'
                        : 'border-[#E6DEC8] bg-[#FDFBF7] text-[#9A732C] hover:bg-[#9A732C] hover:text-white'
                    }`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Magazine Spread Viewport (3D Book Flip Perspective) */}
      <div className="mt-6" style={{ perspective: '1600px' }}>
        <div className="relative overflow-hidden border border-[#DCD2BC] bg-white shadow-[0_18px_45px_rgba(28,25,23,0.12)]">
          {/* Central Book Spine Crease (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute inset-y-0 left-1/2 z-20 w-8 -translate-x-1/2 bg-gradient-to-r from-black/[0.04] via-black/[0.11] to-black/[0.04]"
          />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`${safeIndex}-${editionLang}`}
              custom={direction}
              initial={{
                opacity: 0,
                rotateY: direction > 0 ? 10 : -10,
                x: direction > 0 ? 20 : -20,
              }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{
                opacity: 0,
                rotateY: direction > 0 ? -10 : 10,
                x: direction > 0 ? -20 : 20,
              }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2 min-h-[470px]"
            >
              {/* COVER SPREAD */}
              {currentSpread.type === 'cover' && (
                <>
                  <div className="relative min-h-[340px] lg:min-h-[470px] bg-[#1C1917] overflow-hidden">
                    <img
                      src={HERO_IMAGE}
                      alt="FABERLIC Magazine Cover"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15" />
                    <div className="absolute inset-x-0 bottom-0 p-7 md:p-9 text-white">
                      <div className="text-xs font-medium tracking-[0.2em] text-[#D4B475] uppercase">
                        FABERLIC · {activeLangMeta.label} · {activeLangMeta.nativeName}
                      </div>
                      <h3 className="mt-2 font-display text-3xl md:text-4xl font-semibold leading-tight">
                        {t.brandSubtitle}
                      </h3>
                      <p className="mt-2 text-xs md:text-sm text-white/85 max-w-md">
                        {t.flipbook.editionLabel}: {activeLangMeta.nativeName}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => goTo(1)}
                          className="inline-flex h-10 items-center gap-2 bg-[#9A732C] px-5 text-xs font-semibold text-white hover:bg-[#7D5C21] transition-colors"
                        >
                          <span>{t.flipbook.coverStart}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#FDFBF7] p-7 md:p-9 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#9A732C] border-b border-[#E6DEC8] pb-3">
                        <span className="font-semibold tracking-wider uppercase">
                          {t.flipbook.contentsTitle}
                        </span>
                        <span className="tabular-nums">01 / {String(spreads.length).padStart(2, '0')}</span>
                      </div>

                      <div className="mt-4 divide-y divide-[#EFE8D8]">
                        {spreads.map((sp, idx) => {
                          if (sp.type !== 'category') return null;
                          return (
                            <button
                              key={sp.category}
                              type="button"
                              onClick={() => goTo(idx)}
                              className="flex w-full items-center justify-between py-3 text-left transition-colors hover:text-[#9A732C] group"
                            >
                              <span className="flex items-center gap-3">
                                <span className="text-xs font-semibold text-[#9A732C] tabular-nums">
                                  {sp.chapterNum}
                                </span>
                                <span className="font-display text-lg font-medium text-[#1C1917] group-hover:text-[#9A732C]">
                                  {t.categories[sp.category]}
                                </span>
                              </span>
                              <span className="text-xs text-[#57534E] tabular-nums">
                                {sp.items.length} {t.flipbook.productsCountLabel}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#E6DEC8] pt-4 flex items-center justify-between text-xs text-[#57534E]">
                      <span>{activeLangMeta.nativeName}</span>
                      <a
                        href={withSponsor(activeOfficialUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#9A732C] hover:text-[#7D5C21]"
                      >
                        <span>{t.flipbook.openOfficial}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </>
              )}

              {/* CATEGORY PRODUCT SPREAD */}
              {currentSpread.type === 'category' && (
                <>
                  <div className="relative min-h-[300px] lg:min-h-[470px] bg-[#1C1917] overflow-hidden">
                    <img
                      src={CATEGORY_IMAGES[currentSpread.category] || HERO_IMAGE}
                      alt={t.categories[currentSpread.category]}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7 md:p-9 text-white">
                      <div className="text-xs font-medium tracking-[0.16em] text-[#D4B475] tabular-nums">
                        {currentSpread.chapterNum} · {activeLangMeta.label}
                      </div>
                      <h3 className="mt-2 font-display text-3xl md:text-4xl font-semibold">
                        {t.categories[currentSpread.category]}
                      </h3>
                      <p className="mt-2 text-xs text-white/80 tabular-nums">
                        {currentSpread.items.length} {t.flipbook.productsCountLabel}
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#FDFBF7] p-6 md:p-8 flex flex-col justify-between">
                    <div className="space-y-3 max-h-[385px] overflow-y-auto pr-1">
                      {currentSpread.items.map((prod) => {
                        const isAdded = addedId === prod.id;
                        return (
                          <div
                            key={prod.id}
                            className="border border-[#E6DEC8] bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="text-[11px] text-[#57534E] tabular-nums">
                                {t.catalog.articlePrefix} {prod.article} · {prod.series}
                                {prod.volume ? ` · ${prod.volume}` : ''}
                              </div>
                              <button
                                type="button"
                                onClick={() => onOpenDetail(prod)}
                                className="mt-0.5 block text-left font-display text-lg font-semibold text-[#1C1917] hover:text-[#9A732C] transition-colors leading-snug"
                              >
                                {prod.name}
                              </button>
                            </div>

                            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                              <span className="text-sm font-semibold text-[#1C1917] tabular-nums whitespace-nowrap">
                                {prod.price.toLocaleString('ru-RU')} {t.catalog.currency}
                              </span>
                              <button
                                type="button"
                                disabled={!prod.inStock}
                                onClick={() => handleQuickAdd(prod)}
                                className={`inline-flex h-9 items-center gap-1.5 px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                                  isAdded
                                    ? 'bg-[#9A732C] text-white'
                                    : 'bg-[#1C1917] text-white hover:bg-[#9A732C]'
                                } disabled:opacity-45`}
                              >
                                {isAdded ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" />
                                    <span>{t.catalog.added}</span>
                                  </>
                                ) : (
                                  <>
                                    <ShoppingBag className="h-3.5 w-3.5" />
                                    <span>{t.catalog.addToCart}</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E6DEC8] flex items-center justify-between text-xs text-[#57534E]">
                      <span className="tabular-nums">
                        {t.flipbook.pageLabel} {String(safeIndex + 1).padStart(2, '0')} /{' '}
                        {String(spreads.length).padStart(2, '0')}
                      </span>
                      <a
                        href={withSponsor(activeOfficialUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#9A732C] hover:text-[#7D5C21]"
                      >
                        <span>{t.flipbook.openOfficial}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </>
              )}

              {/* BACK COVER SPREAD: ALL 5 LANGUAGE LINKS + ORDER */}
              {currentSpread.type === 'back' && (
                <>
                  <div className="bg-[#1C1917] text-white p-7 md:p-9 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-medium tracking-[0.16em] text-[#D4B475] uppercase">
                        FABERLIC
                      </div>
                      <h3 className="mt-3 font-display text-3xl font-semibold leading-tight">
                        {t.flipbook.backTitle}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/80">
                        {t.flipbook.backSubtitle}
                      </p>
                    </div>

                    <div className="mt-6 space-y-3 text-xs text-white/85">
                      <div>{t.contacts.addressValue}</div>
                      <a
                        href={buildWhatsAppUrl(
                          'Здравствуйте! Хочу заказать продукцию по каталогу FABERLIC.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 bg-[#9A732C] px-5 text-xs font-semibold text-white hover:bg-[#7D5C21] transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>WhatsApp: {WHATSAPP_NUMBER_DISPLAY}</span>
                      </a>
                    </div>
                  </div>

                  <div className="bg-[#FDFBF7] p-7 md:p-9 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-semibold tracking-wider text-[#9A732C] uppercase border-b border-[#E6DEC8] pb-3">
                        {t.flipbook.allLangsHeading}
                      </div>
                      <div className="mt-4 space-y-2.5">
                        {LANGUAGES.map((lang) => {
                          const url = catalogLinks[lang.code] || DEFAULT_CATALOG_LINKS[lang.code];
                          return (
                            <a
                              key={lang.code}
                              href={withSponsor(url)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between border border-[#E6DEC8] bg-white px-4 py-3 text-sm transition-colors hover:border-[#9A732C] hover:bg-[#F5F0E8]"
                            >
                              <span className="font-medium text-[#1C1917]">
                                {lang.label} · {lang.nativeName}
                              </span>
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A732C]">
                                <span>{t.flipbook.openOfficial}</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </span>
                            </a>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#E6DEC8] text-xs text-[#57534E] tabular-nums">
                      {t.flipbook.pageLabel} {String(safeIndex + 1).padStart(2, '0')} /{' '}
                      {String(spreads.length).padStart(2, '0')}
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Page-Turning Controls */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => goTo(safeIndex - 1)}
          disabled={safeIndex === 0}
          className="inline-flex h-11 items-center gap-2 border border-[#E6DEC8] bg-white px-4 text-xs font-semibold text-[#1C1917] transition-colors hover:border-[#9A732C] disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>{t.flipbook.prevPage}</span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {spreads.map((sp, idx) => (
            <button
              key={sp.type === 'category' ? sp.category : sp.type}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`${t.flipbook.pageLabel} ${idx + 1}`}
              className={`h-9 min-w-[36px] px-2.5 text-xs font-semibold tabular-nums border transition-colors ${
                idx === safeIndex
                  ? 'border-[#1C1917] bg-[#1C1917] text-white'
                  : 'border-[#E6DEC8] bg-white text-[#57534E] hover:border-[#9A732C] hover:text-[#1C1917]'
              }`}
            >
              {String(idx + 1).padStart(2, '0')}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(safeIndex + 1)}
          disabled={safeIndex >= spreads.length - 1}
          className="inline-flex h-11 items-center gap-2 bg-[#1C1917] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#9A732C] disabled:opacity-40"
        >
          <span>{t.flipbook.nextPage}</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
