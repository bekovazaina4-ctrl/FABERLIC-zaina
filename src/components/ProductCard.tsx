import { MessageCircle, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { buildWhatsAppUrl } from '../constants';
import { TranslationBundle } from '../i18n/translations';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  t: TranslationBundle;
  onAddToCart: (product: Product) => void;
  onOpenDetail: (product: Product) => void;
}

export function ProductCard({ product, t, onAddToCart, onOpenDetail }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.inStock) return;
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Здравствуйте! Хочу заказать товар FABERLIC: ${product.name} (арт. ${product.article}) — ${product.price} сом.`
  );

  return (
    <article
      onClick={() => onOpenDetail(product)}
      className="group cursor-pointer flex flex-col bg-white border border-[#E6DEC8] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(28,25,23,0.06)]"
    >
      <div className="relative aspect-[7/10] w-full overflow-hidden bg-[#F5F0E8]">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F5F0E8] to-[#EAE1D0] p-6 text-center">
            <span className="font-display text-2xl text-[#9A732C]">FABERLIC</span>
            <span className="mt-1 text-xs text-[#57534E]">{product.series}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs text-[#57534E]">
          <span>{t.categories[product.category]}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {t.catalog.articlePrefix} {product.article}
          </span>
          {product.volume && (
            <>
              <span aria-hidden="true">·</span>
              <span>{product.volume}</span>
            </>
          )}
        </div>

        <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[#1C1917] line-clamp-2">
          {product.name}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#57534E] line-clamp-2">
          {product.description}
        </p>

        <div className="mt-5 pt-4 border-t border-[#F0EAE0] flex items-center justify-between gap-4">
          <div>
            <div className="text-lg font-semibold text-[#1C1917] tabular-nums">
              {product.price.toLocaleString('ru-RU')} {t.catalog.currency}
            </div>
            <div className="text-xs text-[#57534E]">
              {product.inStock ? t.catalog.inStock : t.catalog.outOfStock}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${t.catalog.orderWhatsapp}: ${product.name}`}
              title={t.catalog.orderWhatsapp}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#E6DEC8] text-[#1C1917] transition-colors hover:border-[#9A732C] hover:text-[#9A732C]"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <button
              type="button"
              disabled={!product.inStock}
              onClick={handleAdd}
              className={`inline-flex h-10 items-center gap-2 px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                !product.inStock
                  ? 'bg-[#E6DEC8] text-[#57534E] cursor-not-allowed'
                  : justAdded
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-[#9A732C] text-white hover:bg-[#7D5C21]'
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>{justAdded ? t.catalog.added : t.catalog.addToCart}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
