import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { LANGUAGES, TranslationBundle } from '../i18n/translations';
import { LanguageCode, PageRoute } from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  cartCount: number;
  onOpenCart: () => void;
  t: TranslationBundle;
}

export function Navbar({
  currentPage,
  onNavigate,
  language,
  onLanguageChange,
  cartCount,
  onOpenCart,
  t,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryLinks: Array<{ id: PageRoute; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'catalog', label: t.nav.catalog },
    { id: 'about', label: t.nav.about },
    { id: 'business', label: t.nav.business },
    { id: 'contacts', label: t.nav.contacts },
  ];

  const secondaryLinks: Array<{ id: PageRoute; label: string }> = [
    { id: 'reviews', label: t.nav.reviews },
    { id: 'faq', label: t.nav.faq },
    { id: 'admin', label: t.nav.admin },
  ];

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <div className="sticky top-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-sm border-b border-[#E6DEC8]">
      {/* Slim desktop utility bar (36px) for languages & secondary pages */}
      <div className="hidden md:block h-9 border-b border-[#EFE8D8] bg-[#F5F0E8]/70">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6 text-xs text-[#57534E]">
          <div className="flex items-center gap-5">
            {secondaryLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#1C1917] ${
                  currentPage === item.id ? 'font-semibold text-[#9A732C]' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3" role="group" aria-label="Выбор языка">
            {LANGUAGES.map((lang, idx) => (
              <span key={lang.code} className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  className={`whitespace-nowrap shrink-0 transition-colors ${
                    language === lang.code
                      ? 'font-semibold text-[#1C1917] underline underline-offset-4 decoration-[#9A732C]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {lang.label}
                </button>
                {idx < LANGUAGES.length - 1 && (
                  <span aria-hidden="true" className="text-[#D4CBB8]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Strict 3-zone Top Bar Contract */}
      <header className="mx-auto flex h-14 md:h-16 max-w-[1200px] items-center justify-between gap-8 px-4 md:px-6">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-2xl font-semibold tracking-[0.14em] text-[#1C1917] whitespace-nowrap shrink-0"
        >
          FABERLIC
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]">
          {primaryLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1C1917] border-b-2 ${
                currentPage === item.id
                  ? 'border-[#9A732C] text-[#1C1917]'
                  : 'border-transparent'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (Shopping Bag) + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex h-10 items-center gap-2 bg-[#1C1917] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#9A732C] whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{t.nav.cart}</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center border border-[#E6DEC8] bg-white text-[#1C1917]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E6DEC8] bg-[#FDFBF7] px-4 py-5 space-y-5">
          <nav className="grid grid-cols-2 gap-2">
            {[...primaryLinks, ...secondaryLinks].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`flex h-11 items-center px-3 text-left text-sm font-medium border transition-colors ${
                  currentPage === item.id
                    ? 'border-[#9A732C] bg-[#F5F0E8] text-[#1C1917]'
                    : 'border-[#E6DEC8] bg-white text-[#57534E]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#E6DEC8]">
            <div className="flex flex-wrap items-center gap-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  className={`h-9 px-3 text-xs font-medium border transition-colors ${
                    language === lang.code
                      ? 'border-[#9A732C] bg-[#9A732C] text-white'
                      : 'border-[#E6DEC8] bg-white text-[#57534E]'
                  }`}
                >
                  {lang.label} · {lang.nativeName}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
