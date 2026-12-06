import { Star } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { TranslationBundle } from '../i18n/translations';
import { CustomerReview } from '../types';

interface ReviewsPageProps {
  t: TranslationBundle;
  reviews: CustomerReview[];
  onReviewAdded: (review: CustomerReview) => void;
}

export function ReviewsPage({ t, reviews, onReviewAdded }: ReviewsPageProps) {
  const [authorName, setAuthorName] = useState('');
  const [city, setCity] = useState('');
  const [productTitle, setProductTitle] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ authorName, city, productTitle, rating, text }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Не удалось сохранить отзыв.');
      } else {
        onReviewAdded(data.review);
        setAuthorName('');
        setCity('');
        setProductTitle('');
        setRating(5);
        setText('');
        setSuccess(true);
      }
    } catch {
      setError('Ошибка соединения с сервером.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-[1200px] px-4 md:px-6 py-10 md:py-14 space-y-14">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-wider text-[#9A732C]">{t.reviews.kicker}</p>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-[#1C1917]">
          {t.reviews.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#57534E]">{t.reviews.lead}</p>
      </div>

      {/* Real reviews list or honest empty state */}
      {reviews.length === 0 ? (
        <div className="border border-[#E6DEC8] bg-[#F5F0E8] p-10 text-center">
          <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
            {t.reviews.emptyTitle}
          </h2>
          <p className="mt-2 text-sm text-[#57534E] max-w-lg mx-auto">{t.reviews.emptyDesc}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((rev) => (
            <article key={rev.id} className="border border-[#E6DEC8] bg-white p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[#9A732C]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < rev.rating ? 'fill-[#9A732C]' : 'text-[#E6DEC8]'}`}
                    />
                  ))}
                </div>
                {rev.productTitle && (
                  <p className="mt-3 text-xs font-medium text-[#9A732C]">{rev.productTitle}</p>
                )}
                <p className="mt-2 text-sm leading-relaxed text-[#1C1917]">{rev.text}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#F0EAE0] flex items-center justify-between text-xs text-[#57534E]">
                <span className="font-semibold text-[#1C1917]">
                  {rev.authorName}
                  {rev.city ? ` · ${rev.city}` : ''}
                </span>
                <span className="tabular-nums">
                  {new Date(rev.createdAt).toLocaleDateString('ru-RU')}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Submit Review Form */}
      <div className="border border-[#E6DEC8] bg-white p-8 md:p-10">
        <h2 className="font-display text-3xl font-semibold text-[#1C1917]">
          {t.reviews.formTitle}
        </h2>

        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[#57534E] mb-1.5">
              {t.reviews.authorName} *
            </label>
            <input
              type="text"
              required
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              className="h-11 w-full border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm text-[#1C1917] focus:border-[#9A732C] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#57534E] mb-1.5">
              {t.reviews.city}
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-11 w-full border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm text-[#1C1917] focus:border-[#9A732C] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#57534E] mb-1.5">
              {t.reviews.productTitle}
            </label>
            <input
              type="text"
              value={productTitle}
              onChange={(e) => setProductTitle(e.target.value)}
              className="h-11 w-full border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm text-[#1C1917] focus:border-[#9A732C] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#57534E] mb-1.5">
              {t.reviews.rating}
            </label>
            <div className="flex h-11 items-center gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setRating(num)}
                  aria-label={`${num} звезд`}
                  className="p-1"
                >
                  <Star
                    className={`h-5 w-5 ${
                      num <= rating ? 'fill-[#9A732C] text-[#9A732C]' : 'text-[#D4CBB8]'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-[#57534E] mb-1.5">
              {t.reviews.text} *
            </label>
            <textarea
              rows={4}
              required
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full border border-[#E6DEC8] bg-[#FDFBF7] p-3.5 text-sm text-[#1C1917] focus:border-[#9A732C] focus:outline-none"
            />
          </div>

          {error && (
            <div className="md:col-span-2 text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3">
              {error}
            </div>
          )}

          {success && (
            <div className="md:col-span-2 text-sm text-[#1C1917] bg-[#F5F0E8] border border-[#9A732C] px-4 py-3">
              {t.reviews.successMsg}
            </div>
          )}

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={submitting}
              className="h-11 bg-[#9A732C] px-7 text-xs font-semibold text-white hover:bg-[#7D5C21] transition-colors disabled:opacity-60"
            >
              {t.reviews.submitBtn}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
