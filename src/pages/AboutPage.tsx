import { QualityStandards } from '../components/QualityStandards';
import { CATEGORY_IMAGES } from '../constants';
import { TranslationBundle } from '../i18n/translations';
import { LanguageCode, PageRoute } from '../types';

interface AboutPageProps {
  t: TranslationBundle;
  language: LanguageCode;
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ t, language, onNavigate }: AboutPageProps) {
  return (
    <section className="mx-auto max-w-[1200px] px-4 md:px-6 py-10 md:py-14 space-y-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-medium tracking-wider text-[#9A732C]">{t.about.kicker}</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-semibold leading-tight text-[#1C1917]">
            {t.about.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#57534E]">{t.about.lead}</p>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] lg:h-full overflow-hidden border border-[#E6DEC8] bg-[#F5F0E8]">
            <img
              src={CATEGORY_IMAGES.skincare}
              alt="Лаборатория кислородной косметики FABERLIC"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* International Scale Stats */}
      <div>
        <h2 className="font-display text-3xl font-semibold text-[#1C1917] mb-6">
          {t.about.scaleTitle}
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#E6DEC8] py-8">
          {t.about.scaleStats.map((stat) => (
            <div key={stat.label} className="space-y-1.5">
              <div className="font-display text-4xl font-semibold text-[#9A732C] tabular-nums">
                {stat.value}
              </div>
              <p className="text-sm text-[#57534E]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div>
        <h2 className="font-display text-3xl font-semibold text-[#1C1917] mb-8">
          {t.about.timelineTitle}
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.about.milestones.map((item) => (
            <div key={item.year} className="border border-[#E6DEC8] bg-white p-7">
              <div className="text-xs font-semibold tracking-wider text-[#9A732C] tabular-nums">
                {item.year}
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#1C1917]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <QualityStandards language={language} />

      {/* Advantages */}
      <div className="bg-[#F5F0E8] border border-[#E6DEC8] p-8 md:p-10">
        <h2 className="font-display text-3xl font-semibold text-[#1C1917]">
          {t.about.advantagesTitle}
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {t.about.advantages.map((adv, idx) => (
            <div key={adv.title} className="space-y-2">
              <div className="text-xs font-semibold text-[#9A732C] tabular-nums">0{idx + 1}.</div>
              <h3 className="font-display text-xl font-semibold text-[#1C1917]">{adv.title}</h3>
              <p className="text-sm leading-relaxed text-[#57534E]">{adv.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-[#E6DEC8] flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="h-11 bg-[#1C1917] px-6 text-xs font-semibold text-white hover:bg-[#9A732C] transition-colors"
          >
            {t.hero.primaryCta}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('business')}
            className="h-11 border border-[#1C1917] bg-white px-6 text-xs font-semibold text-[#1C1917] hover:bg-[#FDFBF7] transition-colors"
          >
            {t.hero.secondaryCta}
          </button>
        </div>
      </div>
    </section>
  );
}
