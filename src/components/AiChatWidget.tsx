import { MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { buildWhatsAppUrl } from '../constants';
import { TranslationBundle } from '../i18n/translations';
import { LanguageCode } from '../types';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface AiChatWidgetProps {
  open: boolean;
  onClose: () => void;
  t: TranslationBundle;
  language: LanguageCode;
}

export function AiChatWidget({ open, onClose, t, language }: AiChatWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  if (!open) return null;

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = messages.map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Не удалось получить ответ.');
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `m-${Date.now()}`,
            role: 'model',
            text: data.reply,
          },
        ]);
      }
    } catch {
      setError('Ошибка соединения с сервером.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex w-[calc(100vw-2rem)] sm:w-[400px] max-h-[82vh] flex-col border border-[#E6DEC8] bg-[#FDFBF7] shadow-[0_20px_50px_rgba(28,25,23,0.18)]"
      role="dialog"
      aria-modal="false"
      aria-label={t.aiChat.title}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b border-[#E6DEC8] bg-[#F5F0E8] px-5 py-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#1C1917] leading-tight">
            {t.aiChat.title}
          </h3>
          <p className="mt-0.5 text-xs text-[#57534E]">{t.aiChat.subtitle}</p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setMessages([]);
                setError('');
              }}
              title={t.aiChat.clear}
              aria-label={t.aiChat.clear}
              className="flex h-8 w-8 items-center justify-center border border-[#E6DEC8] bg-white text-[#57534E] hover:text-[#1C1917]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть чат"
            className="flex h-8 w-8 items-center justify-center border border-[#E6DEC8] bg-white text-[#1C1917] hover:bg-[#FDFBF7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-[280px] max-h-[420px] bg-[#FDFBF7]">
        <div className="border border-[#E6DEC8] bg-white p-3.5 text-xs leading-relaxed text-[#1C1917]">
          {t.aiChat.welcome}
        </div>

        {messages.length === 0 && (
          <div className="space-y-2 pt-1">
            {t.aiChat.prompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="block w-full border border-[#E6DEC8] bg-white px-3.5 py-2.5 text-left text-xs text-[#1C1917] transition-colors hover:border-[#9A732C] hover:bg-[#F5F0E8]"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'bg-[#1C1917] text-white'
                  : 'border border-[#E6DEC8] bg-white text-[#1C1917]'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="border border-[#E6DEC8] bg-[#F5F0E8] px-3.5 py-2 text-xs text-[#57534E]">
              {t.aiChat.thinking}
            </div>
          </div>
        )}

        {error && (
          <div className="border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
            {error}
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Quick WhatsApp handoff strip */}
      <div className="flex items-center justify-between border-t border-[#EFE8D8] bg-[#F5F0E8]/60 px-4 py-2 text-[11px] text-[#57534E]">
        <span>+996 555 207 292</span>
        <a
          href={buildWhatsAppUrl('Здравствуйте! Нужна консультация менеджера FABERLIC.')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-[#9A732C] hover:text-[#7D5C21]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>{t.aiChat.whatsappHandoff}</span>
        </a>
      </div>

      {/* Input form */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[#E6DEC8] bg-white p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.aiChat.placeholder}
          maxLength={1500}
          className="h-10 flex-1 border border-[#E6DEC8] bg-[#FDFBF7] px-3 text-xs text-[#1C1917] placeholder:text-[#8C8478] focus:border-[#9A732C] focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label={t.aiChat.send}
          className="inline-flex h-10 items-center justify-center bg-[#9A732C] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#7D5C21] disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}
