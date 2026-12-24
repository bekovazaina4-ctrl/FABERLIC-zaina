import { CheckCircle2, MessageCircle } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PAGE_BANNERS, buildWhatsAppUrl } from '../constants';
import { TranslationBundle } from '../i18n/translations';

interface BusinessPageProps {
  t: TranslationBundle;
}

export function BusinessPage({ t }: BusinessPageProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('Кыргызстан');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/consultants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, phone, email, city, country, comment }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Ошибка отправки заявки.');
      } else {
        setSubmitted(true);
        setFullName('');
        setPhone('');
        setEmail('');
        setCity('');
        setComment('');
      }
    } catch {
      setError('Не удалось подключиться к серверу.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-[1200px] px-4 md:px-6 py-10 md:py-14 space-y-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-medium tracking-wider text-[#9A732C]">{t.business.kicker}</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-semibold leading-tight text-[#1C1917]">
            {t.business.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#57534E]">{t.business.lead}</p>
        </div>

        <div className="lg:col-span-6 flex items-center">
          <div className="aspect-[9/5] w-full overflow-hidden border border-[#E6DEC8] bg-[#F5F0E8]">
            <img
              src={PAGE_BANNERS.business}
              alt="FABERLIC — культовые продукты"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div>
        <h2 className="font-display text-3xl font-semibold text-[#1C1917] mb-8">
          {t.business.benefitsTitle}
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.business.benefits.map((b) => (
            <div key={b.title} className="border border-[#E6DEC8] bg-white p-7">
              <h3 className="font-display text-2xl font-semibold text-[#1C1917]">{b.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3 Steps */}
      <div className="bg-[#F5F0E8] border border-[#E6DEC8] p-8 md:p-10">
        <h2 className="font-display text-3xl font-semibold text-[#1C1917]">
          {t.business.stepsTitle}
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {t.business.steps.map((step) => (
            <div key={step.num} className="space-y-2">
              <div className="font-display text-3xl font-semibold text-[#9A732C] tabular-nums">
                {step.num}
              </div>
              <h3 className="font-display text-xl font-semibold text-[#1C1917]">{step.title}</h3>
              <p className="text-sm leading-relaxed text-[#57534E]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Consultant Registration Form */}
      <div className="border border-[#E6DEC8] bg-white p-8 md:p-10">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-[#1C1917]">
            {t.business.formTitle}
          </h2>
          <p className="mt-2 text-sm text-[#57534E]">{t.business.formSubtitle}</p>
        </div>

        {submitted ? (
          <div className="mt-8 border border-[#E6DEC8] bg-[#F5F0E8] p-6 space-y-4">
            <div className="flex items-center gap-3 text-[#1C1917]">
              <CheckCircle2 className="h-5 w-5 text-[#9A732C]" />
              <span className="font-display text-2xl font-semibold">{t.business.successTitle}</span>
            </div>
            <p className="text-sm text-[#57534E]">{t.business.successDesc}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={buildWhatsAppUrl('Здравствуйте! Я оставил(а) заявку на регистрацию консультанта FABERLIC.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 bg-[#9A732C] px-5 text-xs font-semibold text-white hover:bg-[#7D5C21]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.business.whatsappConsult}</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="h-11 border border-[#E6DEC8] bg-white px-5 text-xs font-medium text-[#1C1917]"
              >
                Отправить ещё одну заявку
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                {t.business.fullName} *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="h-11 w-full border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm text-[#1C1917] focus:border-[#9A732C] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                {t.business.phone} *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+996 ..."
                className="h-11 w-full border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm text-[#1C1917] focus:border-[#9A732C] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                {t.business.country}
              </label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="h-11 w-full border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm text-[#1C1917] focus:border-[#9A732C] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                {t.business.city} *
              </label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="h-11 w-full border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm text-[#1C1917] focus:border-[#9A732C] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                {t.business.email}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm text-[#1C1917] focus:border-[#9A732C] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                {t.business.comment}
              </label>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full border border-[#E6DEC8] bg-[#FDFBF7] p-3.5 text-sm text-[#1C1917] focus:border-[#9A732C] focus:outline-none"
              />
            </div>

            {error && (
              <div className="md:col-span-2 text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3">
                {error}
              </div>
            )}

            <div className="md:col-span-2 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="h-12 bg-[#9A732C] px-8 text-sm font-semibold text-white transition-colors hover:bg-[#7D5C21] disabled:opacity-60"
              >
                {submitting ? t.business.submitting : t.business.submitBtn}
              </button>

              <a
                href={buildWhatsAppUrl('Здравствуйте! Хочу зарегистрироваться в FABERLIC и получить скидку 20%.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 border border-[#E6DEC8] px-5 text-sm font-medium text-[#1C1917] hover:border-[#9A732C]"
              >
                <MessageCircle className="h-4 w-4 text-[#9A732C]" />
                <span>{t.business.whatsappConsult}</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
