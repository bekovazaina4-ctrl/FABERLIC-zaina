import { MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { buildWhatsAppUrl } from '../constants';
import { TranslationBundle } from '../i18n/translations';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  t: TranslationBundle;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  t,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  if (!product) return null;

  const whatsappUrl = buildWhatsAppUrl(
    `Здравствуйте! Хочу заказать: ${product.name} (арт. ${product.article}) × ${quantity} шт. (${product.price * quantity} сом).`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden bg-[#FDFBF7] border border-[#E6DEC8] md:grid-cols-2 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-white/90 border border-[#E6DEC8] text-[#1C1917] transition-colors hover:bg-[#F5F0E8]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-[7/10] max-h-[60vh] w-full md:max-h-none md:self-start bg-[#F5F0E8]">
          {!imgError ? (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-[#F5F0E8] p-8">
              <span className="font-display text-3xl text-[#9A732C]">FABERLIC</span>
              <span className="mt-2 text-sm text-[#57534E]">{product.series}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between p-6 md:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
              <span>{t.categories[product.category]}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {t.catalog.articlePrefix} {product.article}
              </span>
              {product.series && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{product.series}</span>
                </>
              )}
            </div>

            <h2
              id="pdp-title"
              className="mt-3 font-display text-3xl font-semibold leading-tight text-[#1C1917]"
            >
              {product.name}
            </h2>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-[#1C1917] tabular-nums">
                {product.price.toLocaleString('ru-RU')} {t.catalog.currency}
              </span>
              <span className="text-xs text-[#57534E]">
                {product.inStock ? t.catalog.inStock : t.catalog.outOfStock}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#57534E]">{product.description}</p>

            {product.volume && (
              <div className="mt-5 flex items-center justify-between border-y border-[#E6DEC8] py-3 text-sm">
                <span className="text-[#57534E]">{t.catalog.volumeLabel}</span>
                <span className="font-medium text-[#1C1917]">{product.volume}</span>
              </div>
            )}
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#57534E]">{t.catalog.quantityLabel}</span>
              <div className="inline-flex items-center border border-[#E6DEC8] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Уменьшить количество"
                  className="flex h-10 w-10 items-center justify-center text-[#1C1917] hover:bg-[#F5F0E8]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Увеличить количество"
                  className="flex h-10 w-10 items-center justify-center text-[#1C1917] hover:bg-[#F5F0E8]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => {
                onAddToCart(product, quantity);
                onClose();
              }}
              className="flex w-full h-12 items-center justify-center gap-2 bg-[#9A732C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#7D5C21] disabled:bg-[#E6DEC8] disabled:text-[#57534E]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>
                {t.catalog.addToCart} · {(product.price * quantity).toLocaleString('ru-RU')}{' '}
                {t.catalog.currency}
              </span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full h-11 items-center justify-center gap-2 border border-[#1C1917] bg-white px-6 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#F5F0E8]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.catalog.orderWhatsapp}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
