import { ArrowRight, BadgeCheck, Factory, FlaskConical, MoonStar } from 'lucide-react';
import { withSponsor } from '../constants';
import { IN_VITRO_DOC_URL, QUALITY, QUALITY_SOURCE_URL, QualityKey } from '../i18n/quality';
import { LanguageCode } from '../types';

const ITEMS: Array<{ key: QualityKey; Icon: typeof BadgeCheck; doc?: string }> = [
  { key: 'safety', Icon: FlaskConical, doc: IN_VITRO_DOC_URL },
  { key: 'halal', Icon: MoonStar },
  { key: 'iso', Icon: BadgeCheck },
  { key: 'gmp', Icon: Factory },
];

export function QualityStandards({ language }: { language: LanguageCode }) {
  const q = QUALITY[language];

  return (
    <section id="quality">
      <p className="text-xs font-medium tracking-wider text-[#9A732C]">{q.kicker}</p>
      <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold text-[#1C1917]">
        {q.title}
      </h2>
      <p className="mt-3 text-sm text-[#57534E]">{q.lead}</p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ key, Icon, doc }) => (
          <div key={key} className="flex flex-col border border-[#E6DEC8] bg-white p-6">
            <Icon className="h-7 w-7 text-[#9A732C]" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-4 font-display text-xl font-semibold text-[#1C1917]">
              {q.items[key].title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{q.items[key].desc}</p>
            {doc && (
              <a
                href={doc}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-4 text-sm font-semibold text-[#9A732C] hover:text-[#7D5C21]"
              >
                {q.viewDoc}
              </a>
            )}
          </div>
        ))}
      </div>

      <a
        href={withSponsor(QUALITY_SOURCE_URL)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1C1917] hover:text-[#9A732C] transition-colors"
      >
        <span>{q.source}</span>
        <ArrowRight className="h-4 w-4" />
      </a>
    </section>
  );
}
