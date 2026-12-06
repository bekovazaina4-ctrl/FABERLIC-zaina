import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { TranslationBundle } from '../i18n/translations';
import { PageRoute } from '../types';

interface FaqPageProps {
  t: TranslationBundle;
  onNavigate: (page: PageRoute) => void;
}

export function FaqPage({ t, onNavigate }: FaqPageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-[900px] px-4 md:px-6 py-10 md:py-14 space-y-10">
      <div>
        <p className="text-xs font-medium tracking-wider text-[#9A732C]">{t.faq.kicker}</p>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-[#1C1917]">
          {t.faq.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#57534E]">{t.faq.lead}</p>
      </div>

      <div className="divide-y divide-[#E6DEC8] border-y border-[#E6DEC8] bg-white">
        {t.faq.items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#FDFBF7]"
              >
                <span className="font-display text-xl font-semibold text-[#1C1917]">
                  {item.q}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#9A732C] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-6 text-sm leading-relaxed text-[#57534E]">{item.a}</div>
              )}
            </div>
          );
        })}
      </div>

      <div className="border border-[#E6DEC8] bg-[#F5F0E8] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-[#1C1917]">{t.contacts.lead}</p>
        <button
          type="button"
          onClick={() => onNavigate('contacts')}
          className="h-10 bg-[#1C1917] px-5 text-xs font-semibold text-white hover:bg-[#9A732C] transition-colors whitespace-nowrap shrink-0"
        >
          {t.nav.contacts}
        </button>
      </div>
    </section>
  );
}
