import { ArrowRight, BookOpen, MessageCircle } from 'lucide-react';
import { GoogleMapEmbed } from '../components/GoogleMapEmbed';
import { OfficialCatalogs } from '../components/OfficialCatalogs';
import { ProductCard } from '../components/ProductCard';
import { QualityStandards } from '../components/QualityStandards';
import { HERO_IMAGE, buildWhatsAppUrl } from '../constants';
import { TranslationBundle } from '../i18n/translations';
import { LanguageCode, LiveCatalog, PageRoute, Product } from '../types';

interface HomePageProps {
  t: TranslationBundle;
  language: LanguageCode;
  products: Product[];
  officialCatalogs: LiveCatalog[] | null;
  onNavigate: (page: PageRoute) => void;
  onAddToCart: (product: Product) => void;
  onOpenDetail: (product: Product) => void;
}

export function HomePage({
  t,
  language,
  products,
  officialCatalogs,
  onNavigate,
  onAddToCart,
  onOpenDetail,
}: HomePageProps) {
  const featured = products.filter((p) => p.featured && p.inStock).slice(0, 6);
  const displayFeatured = featured.length > 0 ? featured : products.slice(0, 6);

  const trustPillars = [
    { num: '01', title: t.hero.trust1Title, desc: t.hero.trust1Desc },
    { num: '02', title: t.hero.trust2Title, desc: t.hero.trust2Desc },
    { num: '03', title: t.hero.trust3Title, desc: t.hero.trust3Desc },
    { num: '04', title: t.hero.trust4Title, desc: t.hero.trust4Desc },
  ];

  return (
    <div>
      {/* 1. Storefront Hero */}
      <section className="mx-auto max-w-[1200px] px-4 md:px-6 pt-8 md:pt-12 pb-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 flex flex-col justify-center py-4 lg:pr-6">
            <p className="text-xs font-medium tracking-wider text-[#9A732C]">
              {t.hero.kicker}
            </p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#1C1917]">
              {t.hero.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#57534E] max-w-xl">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="inline-flex h-12 items-center gap-3 bg-[#9A732C] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#7D5C21] whitespace-nowrap shrink-0"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('business')}
                className="inline-flex h-12 items-center border border-[#1C1917] bg-white px-6 text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#F5F0E8] whitespace-nowrap shrink-0"
              >
                {t.hero.secondaryCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[320px] overflow-hidden border border-[#E6DEC8] bg-[#F5F0E8]">
              <img
                src={HERO_IMAGE}
                alt="FABERLIC — коллекция кислородной косметики и парфюмерии"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column advantages strip below hero split */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-b border-[#E6DEC8] py-8 sm:grid-cols-2 lg:grid-cols-4">
          {trustPillars.map((pillar) => (
            <div key={pillar.num} className="space-y-1.5">
              <div className="text-xs font-medium text-[#9A732C] tabular-nums">{pillar.num}</div>
              <h2 className="font-display text-xl font-semibold text-[#1C1917]">{pillar.title}</h2>
              <p className="text-sm leading-relaxed text-[#57534E]">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Official digital catalogs */}
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 py-12">
        <OfficialCatalogs language={language} live={officialCatalogs} />
      </div>

      {/* 2. Featured Collection Grid */}
      <section className="mx-auto max-w-[1200px] px-4 md:px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#9A732C]">
              {t.home.featuredKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold text-[#1C1917]">
              {t.home.featuredTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="inline-flex items-center gap-2 border border-[#E6DEC8] bg-white px-4 h-10 text-xs font-semibold text-[#9A732C] hover:border-[#9A732C] transition-colors whitespace-nowrap"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{t.flipbook.coverStart}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1917] hover:text-[#9A732C] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.home.featuredAll}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {displayFeatured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              t={t}
              onAddToCart={onAddToCart}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      </section>

      {/* Quality standards & certificates */}
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 py-12">
        <QualityStandards language={language} />
      </div>

      {/* 3. Brand Story & Business Opportunity Split */}
      <section className="mx-auto max-w-[1200px] px-4 md:px-6 py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="border border-[#E6DEC8] bg-[#F5F0E8] p-8 md:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#9A732C]">
                {t.home.storyKicker}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#1C1917]">
                {t.home.storyTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#57534E]">{t.home.storyText}</p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1917] hover:text-[#9A732C] transition-colors"
              >
                <span>{t.home.storyCta}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="border border-[#E6DEC8] bg-white p-8 md:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#9A732C]">
                {t.home.businessKicker}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#1C1917]">
                {t.home.businessTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#57534E]">{t.home.businessText}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('business')}
                className="inline-flex h-11 items-center gap-2 bg-[#1C1917] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#9A732C]"
              >
                <span>{t.home.businessCta}</span>
              </button>

              <a
                href={buildWhatsAppUrl('Здравствуйте! Хочу узнать о бизнесе с FABERLIC.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border border-[#E6DEC8] px-4 text-xs font-medium text-[#1C1917] transition-colors hover:border-[#9A732C]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#9A732C]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Location & Map Section */}
      <section className="mx-auto max-w-[1200px] px-4 md:px-6 pb-16">
        <GoogleMapEmbed
          language={language}
          title={t.contacts.mapTitle}
          addressLabel={t.contacts.addressValue}
          openInMapsLabel={t.contacts.openMapBtn}
        />
      </section>
    </div>
  );
}
