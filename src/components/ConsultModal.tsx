import { Bot, MessageCircle, Send, X } from 'lucide-react';
import { WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../constants';
import { TranslationBundle } from '../i18n/translations';
import { PageRoute, PublicTelegramInfo } from '../types';

interface ConsultModalProps {
  open: boolean;
  onClose: () => void;
  telegram: PublicTelegramInfo;
  t: TranslationBundle;
  onNavigate: (page: PageRoute) => void;
  onOpenAiChat?: () => void;
}

export function ConsultModal({
  open,
  onClose,
  telegram,
  t,
  onNavigate,
  onOpenAiChat,
}: ConsultModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-[#FDFBF7] border border-[#E6DEC8] p-7 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-[#E6DEC8] bg-white text-[#1C1917]"
        >
          <X className="h-4 w-4" />
        </button>

        <div>
          <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
            {t.consultModal.title}
          </h3>
          <p className="mt-1.5 text-sm text-[#57534E]">{t.consultModal.subtitle}</p>
        </div>

        <div className="space-y-3">
          {onOpenAiChat && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAiChat();
              }}
              className="group flex h-12 w-full items-center justify-center gap-2 border border-[#9A732C] bg-[#F5F0E8] px-4 text-xs font-semibold text-[#1C1917] hover:bg-[#9A732C] hover:text-white transition-colors"
            >
              <Bot className="h-4 w-4 text-[#9A732C] group-hover:text-white transition-colors" />
              <span>{t.aiChat.title}</span>
            </button>
          )}

          <a
            href={buildWhatsAppUrl('Здравствуйте! Хочу получить онлайн-консультацию по продукции FABERLIC.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-full items-center justify-center gap-2 bg-[#9A732C] px-4 text-xs font-semibold text-white hover:bg-[#7D5C21] transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
          </a>

          {telegram.enabled && telegram.botUrl ? (
            <a
              href={telegram.botUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-full items-center justify-center gap-2 bg-[#1C1917] px-4 text-xs font-semibold text-white hover:bg-[#9A732C] transition-colors"
            >
              <Send className="h-4 w-4" />
              <span>Telegram @{telegram.botUsername}</span>
            </a>
          ) : (
            <div className="border border-[#E6DEC8] bg-[#F5F0E8] p-4 space-y-2">
              <div className="text-xs font-semibold text-[#1C1917]">
                {t.consultModal.telegramNotReadyTitle}
              </div>
              <p className="text-xs leading-relaxed text-[#57534E]">
                {t.consultModal.telegramNotReadyDesc}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('admin');
                }}
                className="text-xs font-semibold text-[#9A732C] underline underline-offset-4"
              >
                {t.consultModal.openAdminTelegram}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('contacts');
            }}
            className="flex h-11 w-full items-center justify-center border border-[#E6DEC8] bg-white text-xs font-semibold text-[#1C1917] hover:bg-[#F5F0E8]"
          >
            {t.contacts.formTitle}
          </button>
        </div>
      </div>
    </div>
  );
}
