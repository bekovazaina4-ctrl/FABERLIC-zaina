import { CheckCircle2, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { buildWhatsAppUrl } from '../constants';
import { TranslationBundle } from '../i18n/translations';
import { CartItem } from '../types';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClearCart: () => void;
  t: TranslationBundle;
}

export function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClearCart,
  t,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Бишкек');
  const [address, setAddress] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'courier'>('pickup');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrderNumber, setConfirmedOrderNumber] = useState<string | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const buildCartWhatsAppMessage = () => {
    const lines = items
      .map(
        (i) =>
          `• ${i.product.name} (арт. ${i.product.article}) × ${i.quantity} = ${
            i.product.price * i.quantity
          } сом`
      )
      .join('\n');
    return `Здравствуйте! Заказ FABERLIC:\n${lines}\n\nИтого: ${subtotal} сом${
      customerName ? `\nИмя: ${customerName}` : ''
    }${city ? `\nГород: ${city}` : ''}`;
  };

  const handleCheckout = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          city,
          address,
          deliveryMethod,
          comment,
          items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Не удалось оформить заказ.');
      } else {
        setConfirmedOrderNumber(data.order.orderNumber);
        onClearCart();
        setCustomerName('');
        setPhone('');
        setAddress('');
        setComment('');
      }
    } catch {
      setError('Ошибка соединения с сервером.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={t.cart.title}
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-[#FDFBF7] border-l border-[#E6DEC8]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E6DEC8] px-6 py-5">
          <h2 className="font-display text-2xl font-semibold text-[#1C1917]">{t.cart.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть корзину"
            className="flex h-10 w-10 items-center justify-center border border-[#E6DEC8] bg-white text-[#1C1917] hover:bg-[#F5F0E8]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {confirmedOrderNumber ? (
            <div className="border border-[#E6DEC8] bg-[#F5F0E8] p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#1C1917]">
                <CheckCircle2 className="h-5 w-5 text-[#9A732C]" />
                <h3 className="font-display text-2xl font-semibold">{t.cart.orderSuccessTitle}</h3>
              </div>
              <p className="text-sm text-[#57534E]">
                {t.cart.orderSuccessNumber}{' '}
                <strong className="text-[#1C1917] tabular-nums">{confirmedOrderNumber}</strong>
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrderNumber(null);
                  onClose();
                }}
                className="mt-2 h-10 bg-[#1C1917] px-5 text-xs font-semibold text-white"
              >
                OK
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="font-display text-2xl text-[#1C1917]">{t.cart.empty}</p>
              <p className="text-sm text-[#57534E]">{t.cart.emptyHint}</p>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-[#E6DEC8] border-b border-[#E6DEC8]">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="py-4 flex gap-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="h-20 w-20 shrink-0 object-cover border border-[#E6DEC8] bg-[#F5F0E8]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-[#57534E] tabular-nums">
                        {t.catalog.articlePrefix} {product.article}
                      </div>
                      <h4 className="mt-0.5 text-sm font-semibold text-[#1C1917] line-clamp-2">
                        {product.name}
                      </h4>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#E6DEC8] bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label="Уменьшить"
                            className="flex h-8 w-8 items-center justify-center hover:bg-[#F5F0E8]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label="Увеличить"
                            className="flex h-8 w-8 items-center justify-center hover:bg-[#F5F0E8]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold text-[#1C1917] tabular-nums">
                            {(product.price * quantity).toLocaleString('ru-RU')} {t.catalog.currency}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemove(product.id)}
                            aria-label={t.cart.remove}
                            className="text-[#57534E] hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between text-base font-semibold text-[#1C1917]">
                <span>{t.cart.subtotal}</span>
                <span className="text-xl tabular-nums">
                  {subtotal.toLocaleString('ru-RU')} {t.catalog.currency}
                </span>
              </div>

              <form onSubmit={handleCheckout} className="space-y-4 pt-4 border-t border-[#E6DEC8]">
                <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                  {t.cart.checkoutTitle}
                </h3>

                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    {t.cart.customerName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="h-10 w-full border border-[#E6DEC8] bg-white px-3 text-sm focus:border-[#9A732C] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">
                      {t.cart.phone} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+996 ..."
                      className="h-10 w-full border border-[#E6DEC8] bg-white px-3 text-sm focus:border-[#9A732C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">
                      {t.cart.city} *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="h-10 w-full border border-[#E6DEC8] bg-white px-3 text-sm focus:border-[#9A732C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    {t.cart.deliveryMethod}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('pickup')}
                      className={`h-10 border px-3 text-xs font-medium ${
                        deliveryMethod === 'pickup'
                          ? 'border-[#1C1917] bg-[#1C1917] text-white'
                          : 'border-[#E6DEC8] bg-white text-[#57534E]'
                      }`}
                    >
                      {t.cart.pickup}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('courier')}
                      className={`h-10 border px-3 text-xs font-medium ${
                        deliveryMethod === 'courier'
                          ? 'border-[#1C1917] bg-[#1C1917] text-white'
                          : 'border-[#E6DEC8] bg-white text-[#57534E]'
                      }`}
                    >
                      {t.cart.courier}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    {t.cart.address}
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="h-10 w-full border border-[#E6DEC8] bg-white px-3 text-sm focus:border-[#9A732C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    {t.cart.comment}
                  </label>
                  <input
                    type="text"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="h-10 w-full border border-[#E6DEC8] bg-white px-3 text-sm focus:border-[#9A732C] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
                    {error}
                  </div>
                )}

                <div className="space-y-2.5 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="h-11 w-full bg-[#9A732C] text-xs font-semibold text-white hover:bg-[#7D5C21] transition-colors disabled:opacity-60"
                  >
                    {t.cart.submitOrder}
                  </button>

                  <a
                    href={buildWhatsAppUrl(buildCartWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-full items-center justify-center gap-2 border border-[#1C1917] bg-white text-xs font-semibold text-[#1C1917] hover:bg-[#F5F0E8] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#9A732C]" />
                    <span>{t.cart.orderViaWhatsapp}</span>
                  </a>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
