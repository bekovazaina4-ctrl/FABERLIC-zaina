import { Search } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { CatalogFlipbook } from '../components/CatalogFlipbook';
import { OfficialCatalogs } from '../components/OfficialCatalogs';
import { ProductCard } from '../components/ProductCard';
import { PAGE_BANNERS } from '../constants';
import { TranslationBundle } from '../i18n/translations';
import { CatalogLanguageLinks, LanguageCode, LiveCatalog, Product, ProductCategory } from '../types';

interface CatalogPageProps {
  t: TranslationBundle;
  language: LanguageCode;
  products: Product[];
  officialCatalogs: LiveCatalog[] | null;
  catalogLinks: CatalogLanguageLinks;
  onAddToCart: (product: Product) => void;
  onOpenDetail: (product: Product) => void;
}

const CATEGORY_ORDER: Array<'all' | ProductCategory> = [
  'all',
  'skincare',
  'cosmetics',
  'perfumery',
  'supplements',
  'clothing',
  'accessories',
  'home',
];

export function CatalogPage({
  t,
  language,
  products,
  officialCatalogs,
  catalogLinks,
  onAddToCart,
  onOpenDetail,
}: CatalogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'priceAsc' | 'priceDesc'>('featured');
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        p.name.toLowerCase().includes(query) ||
        p.article.toLowerCase().includes(query) ||
        p.series.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'priceAsc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceDesc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <section className="mx-auto max-w-[1200px] px-4 md:px-6 py-10 md:py-14">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6">
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-[#1C1917]">
            {t.catalog.title}
          </h1>
          <p className="mt-3 text-sm md:text-base leading-relaxed text-[#57534E]">
            {t.catalog.subtitle}
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[12/11] w-full overflow-hidden border border-[#E6DEC8] bg-[#F5F0E8]">
            <img
              src={PAGE_BANNERS.catalog}
              alt="FABERLIC — омолаживающая серия PDRN"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-10">
        <OfficialCatalogs language={language} live={officialCatalogs} />
      </div>

      {/* Interactive 5-Language Page-Flipping Catalog */}
      <div className="mt-12">
        <CatalogFlipbook
          t={t}
          language={language}
          products={products}
          catalogLinks={catalogLinks}
          onAddToCart={onAddToCart}
          onOpenDetail={onOpenDetail}
          onScrollToGrid={() => gridRef.current?.scrollIntoView({ behavior: 'smooth' })}
        />
      </div>

      {/* Search and Sort toolbar */}
      <div
        ref={gridRef}
        className="mt-12 pt-8 border-t border-[#E6DEC8] flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
      >
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.catalog.searchPlaceholder}
            className="h-11 w-full border border-[#E6DEC8] bg-white pl-10 pr-4 text-sm text-[#1C1917] placeholder:text-[#8C8478] focus:border-[#9A732C] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="catalog-sort" className="text-xs font-medium text-[#57534E]">
            {t.catalog.sortLabel}:
          </label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'featured' | 'priceAsc' | 'priceDesc')}
            className="h-11 border border-[#E6DEC8] bg-white px-3.5 text-sm text-[#1C1917] focus:border-[#9A732C] focus:outline-none"
          >
            <option value="featured">{t.catalog.sortFeatured}</option>
            <option value="priceAsc">{t.catalog.sortPriceAsc}</option>
            <option value="priceDesc">{t.catalog.sortPriceDesc}</option>
          </select>
        </div>
      </div>

      {/* Interactive category filter bar */}
      <div className="mt-5 flex flex-wrap items-center gap-2 border-b border-[#E6DEC8] pb-5">
        {CATEGORY_ORDER.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`h-10 px-4 text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
              selectedCategory === cat
                ? 'border-[#1C1917] bg-[#1C1917] text-white'
                : 'border-[#E6DEC8] bg-white text-[#57534E] hover:border-[#9A732C] hover:text-[#1C1917]'
            }`}
          >
            {t.categories[cat]}
          </button>
        ))}
      </div>

      {/* Product grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              t={t}
              onAddToCart={onAddToCart}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 border border-[#E6DEC8] bg-white p-12 text-center">
          <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
            {t.catalog.emptyTitle}
          </h3>
          <p className="mt-2 text-sm text-[#57534E]">{t.catalog.emptyDesc}</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="mt-6 h-10 bg-[#9A732C] px-5 text-xs font-semibold text-white hover:bg-[#7D5C21]"
          >
            {t.catalog.resetFilters}
          </button>
        </div>
      )}
    </section>
  );
}
