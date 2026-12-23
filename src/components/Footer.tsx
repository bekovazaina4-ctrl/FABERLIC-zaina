import { Instagram, MapPin, MessageCircle, Send } from 'lucide-react';
import { INSTAGRAM_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl, withSponsor } from '../constants';
import { LANGUAGES, TranslationBundle } from '../i18n/translations';
import { LanguageCode, PageRoute, PublicTelegramInfo } from '../types';

interface FooterProps {
  t: TranslationBundle;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onNavigate: (page: PageRoute) => void;
  telegram: PublicTelegramInfo;
  onOpenConsultModal: () => void;
}

export function Footer({
  t,
  language,
  onLanguageChange,
  onNavigate,
  telegram,
  onOpenConsultModal,
}: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl('Здравствуйте! Хочу получить консультацию по продукции FABERLIC.');

  return (
    <footer className="border-t border-[#E6DEC8] bg-[#F5F0E8] text-[#1C1917]">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="font-display text-2xl font-semibold tracking-[0.14em]">FABERLIC</div>
            <p className="text-sm leading-relaxed text-[#57534E] max-w-sm">{t.brandSubtitle}</p>
            <p className="text-xs leading-relaxed text-[#57534E] max-w-sm">
              {t.footer.disclaimer}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  className={`text-xs transition-colors ${
                    language === lang.code
                      ? 'font-semibold text-[#9A732C] underline underline-offset-4'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {lang.nativeName}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold tracking-wider text-[#57534E]">
              {t.footer.navigation}
            </h4>
            <ul className="space-y-2 text-sm">
              {(
                ['home', 'catalog', 'about', 'business', 'reviews', 'faq', 'contacts', 'admin'] as PageRoute[]
              ).map((page) => (
                <li key={page}>
                  <button
                    type="button"
                    onClick={() => onNavigate(page)}
                    className="text-[#1C1917] hover:text-[#9A732C] transition-colors"
                  >
                    {t.nav[page]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold tracking-wider text-[#57534E]">
              {t.footer.connect}
            </h4>
            <div className="space-y-2.5 text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#1C1917] hover:text-[#9A732C] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#9A732C]" />
                <span className="tabular-nums">WhatsApp: {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#1C1917] hover:text-[#9A732C] transition-colors"
              >
                <Instagram className="h-4 w-4 text-[#9A732C]" />
                <span>Instagram: @zaina_bekova</span>
              </a>

              {telegram.enabled && telegram.botUrl ? (
                <a
                  href={telegram.botUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#1C1917] hover:text-[#9A732C] transition-colors"
                >
                  <Send className="h-4 w-4 text-[#9A732C]" />
                  <span>Telegram: @{telegram.botUsername}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenConsultModal}
                  className="flex items-center gap-2.5 text-[#1C1917] hover:text-[#9A732C] transition-colors"
                >
                  <Send className="h-4 w-4 text-[#9A732C]" />
                  <span>{t.contacts.telegramTitle}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigate('contacts')}
                className="flex items-center gap-2.5 text-left text-[#1C1917] hover:text-[#9A732C] transition-colors"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#9A732C]" />
                <span>{t.contacts.addressValue}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E6DEC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <span>
            © {new Date().getFullYear()} FABERLIC · {t.footer.rights}
          </span>
          <a
            href={withSponsor('https://faberlic.com')}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1C1917] transition-colors"
          >
            faberlic.com
          </a>
        </div>
      </div>
    </footer>
  );
}
