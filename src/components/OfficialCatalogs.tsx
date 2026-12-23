import { ExternalLink } from 'lucide-react';
import {
  ALL_CATALOGS_URL,
  CATALOG_TEXTS,
  OFFICIAL_CATALOGS,
  bishkekToday,
  catalogUrl,
} from '../officialCatalogs';
import { LanguageCode } from '../types';

const formatDay = (iso: string) => iso.slice(5).split('-').reverse().join('.');

export function OfficialCatalogs({ language }: { language: LanguageCode }) {
  const tx = CATALOG_TEXTS[language];
  const today = bishkekToday();
  const visible = OFFICIAL_CATALOGS.filter((c) => c.end >= today);

  return (
    <section aria-labelledby="official-catalogs-title">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2
            id="official-catalogs-title"
            className="font-display text-3xl md:text-4xl font-semibold text-[#1C1917]"
          >
            {tx.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{tx.subtitle}</p>
        </div>
        <a
          href={ALL_CATALOGS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A732C] hover:text-[#7D5C21]"
        >
          <span>{tx.all}</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
        </a>
      </div>

      {visible.length > 0 && (
        <div className="mt-7 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {visible.map((c) => {
            const isCurrent = c.start <= today;
            const title = c.kind === 'main' ? tx.main : tx.health;
            return (
              <a
                key={c.id}
                href={catalogUrl(c)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col border border-[#E6DEC8] bg-white transition-shadow hover:shadow-[0_12px_32px_rgba(28,25,23,0.10)]"
              >
                <div className="relative aspect-[7/10] overflow-hidden bg-[#F5F0E8]">
                  <img
                    src={c.cover}
                    alt={`${title} Faberlic ${c.issue}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span
                    className={`absolute left-0 top-0 px-2.5 py-1.5 text-[11px] font-semibold text-white ${
                      isCurrent ? 'bg-[#9A732C]' : 'bg-[#1C1917]'
                    }`}
                  >
                    {isCurrent ? tx.current : tx.next}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-lg font-semibold leading-snug text-[#1C1917]">
                    {title}
                  </h3>
                  <p className="mt-1 flex-1 text-xs text-[#57534E] tabular-nums">
                    № {c.issue} · {formatDay(c.start)}–{formatDay(c.end)}
                    {c.lang ? ` · ${c.lang}` : ''}
                  </p>
                  <span className="mt-3 text-xs font-semibold text-[#9A732C] group-hover:text-[#7D5C21]">
                    {tx.open}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </section>
  );
}
