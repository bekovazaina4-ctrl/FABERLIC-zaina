import { CheckCircle2, Instagram, MessageCircle, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { GoogleMapEmbed } from '../components/GoogleMapEmbed';
import { INSTAGRAM_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../constants';
import { TranslationBundle } from '../i18n/translations';
import { LanguageCode, PageRoute, PublicTelegramInfo } from '../types';

interface ContactsPageProps {
  t: TranslationBundle;
  language: LanguageCode;
  telegram: PublicTelegramInfo;
  onNavigate: (page: PageRoute) => void;
}

export function ContactsPage({ t, language, telegram, onNavigate }: ContactsPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(t.contacts.topics[0] || '');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSent(false);
    setSubmitting(true);
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, topic, message, channel: 'site' }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Не удалось отправить сообщение.');
      } else {
        setSent(true);
        setName('');
        setPhone('');
        setMessage('');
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
        <p className="text-xs font-medium tracking-wider text-[#9A732C]">{t.contacts.kicker}</p>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-[#1C1917]">
          {t.contacts.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#57534E]">{t.contacts.lead}</p>
      </div>

      {/* 3 Direct Integration Channels */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="border border-[#E6DEC8] bg-white p-7 flex flex-col justify-between">
          <div>
            <MessageCircle className="h-5 w-5 text-[#9A732C]" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-[#1C1917]">
              {t.contacts.whatsappTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              {t.contacts.whatsappDesc}
            </p>
            <p className="mt-3 text-sm font-semibold text-[#1C1917] tabular-nums">
              {WHATSAPP_NUMBER_DISPLAY}
            </p>
          </div>
          <a
            href={buildWhatsAppUrl('Здравствуйте! Нужна консультация по продукции FABERLIC.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-11 items-center justify-center bg-[#9A732C] px-5 text-xs font-semibold text-white hover:bg-[#7D5C21] transition-colors"
          >
            {t.contacts.whatsappBtn}
          </a>
        </div>

        <div className="border border-[#E6DEC8] bg-white p-7 flex flex-col justify-between">
          <div>
            <Instagram className="h-5 w-5 text-[#9A732C]" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-[#1C1917]">
              {t.contacts.instagramTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              {t.contacts.instagramDesc}
            </p>
            <p className="mt-3 text-sm font-semibold text-[#1C1917]">@zaina_bekova</p>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-11 items-center justify-center border border-[#1C1917] bg-white px-5 text-xs font-semibold text-[#1C1917] hover:bg-[#F5F0E8] transition-colors"
          >
            {t.contacts.instagramBtn}
          </a>
        </div>

        <div className="border border-[#E6DEC8] bg-white p-7 flex flex-col justify-between">
          <div>
            <Send className="h-5 w-5 text-[#9A732C]" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-[#1C1917]">
              {t.contacts.telegramTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              {telegram.enabled
                ? t.contacts.telegramDescConnected
                : t.contacts.telegramDescPending}
            </p>
            {telegram.enabled && telegram.botUsername && (
              <p className="mt-3 text-sm font-semibold text-[#1C1917]">@{telegram.botUsername}</p>
            )}
          </div>
          {telegram.enabled && telegram.botUrl ? (
            <a
              href={telegram.botUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center justify-center bg-[#1C1917] px-5 text-xs font-semibold text-white hover:bg-[#9A732C] transition-colors"
            >
              {t.contacts.telegramBtnConnected}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="mt-6 inline-flex h-11 items-center justify-center border border-[#E6DEC8] bg-[#F5F0E8] px-5 text-xs font-semibold text-[#1C1917] hover:border-[#9A732C] transition-colors"
            >
              {t.contacts.telegramBtnSetup}
            </button>
          )}
        </div>
      </div>

      {/* Google Maps Embed Iframe */}
      <GoogleMapEmbed
        language={language}
        title={t.contacts.mapTitle}
        addressLabel={t.contacts.addressValue}
        openInMapsLabel={t.contacts.openMapBtn}
      />

      {/* Feedback & Online Consultation Form */}
      <div className="border border-[#E6DEC8] bg-white p-8 md:p-10">
        <h2 className="font-display text-3xl font-semibold text-[#1C1917]">
          {t.contacts.formTitle}
        </h2>

        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[#57534E] mb-1.5">
              {t.contacts.nameLabel} *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11 w-full border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm text-[#1C1917] focus:border-[#9A732C] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#57534E] mb-1.5">
              {t.contacts.phoneLabel} *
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

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-[#57534E] mb-1.5">
              {t.contacts.topicLabel}
            </label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="h-11 w-full border border-[#E6DEC8] bg-[#FDFBF7] px-3.5 text-sm text-[#1C1917] focus:border-[#9A732C] focus:outline-none"
            >
              {t.contacts.topics.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-[#57534E] mb-1.5">
              {t.contacts.messageLabel}
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border border-[#E6DEC8] bg-[#FDFBF7] p-3.5 text-sm text-[#1C1917] focus:border-[#9A732C] focus:outline-none"
            />
          </div>

          {error && (
            <div className="md:col-span-2 text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3">
              {error}
            </div>
          )}

          {sent && (
            <div className="md:col-span-2 flex items-center gap-2 text-sm text-[#1C1917] bg-[#F5F0E8] border border-[#9A732C] px-4 py-3">
              <CheckCircle2 className="h-4 w-4 text-[#9A732C]" />
              <span>{t.contacts.sentSuccess}</span>
            </div>
          )}

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={submitting}
              className="h-11 bg-[#9A732C] px-7 text-xs font-semibold text-white hover:bg-[#7D5C21] transition-colors disabled:opacity-60"
            >
              {t.contacts.sendBtn}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
