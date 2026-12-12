import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { useSalon } from '../context/SalonContext';
import { ServiceCategory } from '../types/salon';
import { ResilientImage } from '../components/ResilientImage';

type FilterValue = 'all' | ServiceCategory;

export function ServicesPage() {
  const { language, t, services } = useSalon();
  const [activeCategory, setActiveCategory] = useState<FilterValue>('all');

  const categoryTabs: { key: FilterValue; label: string }[] = [
    { key: 'all', label: t.services.allCategories },
    { key: 'haircuts', label: t.services.categories.haircuts },
    { key: 'beard', label: t.services.categories.beard },
    { key: 'facial', label: t.services.categories.facial },
    { key: 'grooming', label: t.services.categories.grooming },
  ];

  const filteredServices =
    activeCategory === 'all'
      ? services
      : services.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-[#0A0A0B] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[#C9A96E] uppercase">
            {t.services.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-[#F8F6F2] sm:text-5xl text-balance">
            {t.services.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A19D94]">
            {t.services.subtitle}
          </p>
        </div>

        {/* Demonstration Pricing Notice */}
        <div className="mt-8 flex items-start gap-3 border border-[#C9A96E]/35 bg-[#121215] px-5 py-4 text-sm text-[#D8D4CC]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A96E]" />
          <p>{t.services.demoNotice}</p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Service Categories"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/10 pb-5"
        >
          {categoryTabs.map((tab) => {
            const isSelected = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(tab.key)}
                className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#C9A96E] text-[#0A0A0B] font-semibold'
                    : 'border border-white/15 bg-[#121215] text-[#D8D4CC] hover:border-[#C9A96E]/60 hover:text-[#F8F6F2]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        {filteredServices.length === 0 ? (
          <div className="mt-12 border border-white/10 bg-[#121215] p-12 text-center text-sm text-[#A19D94]">
            {t.services.emptyState}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service, idx) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.03, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between border border-white/10 bg-[#121215] transition-colors hover:border-[#C9A96E]/50"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden border-b border-white/10">
                    <ResilientImage
                      src={service.imageUrl}
                      alt={language === 'am' ? service.nameAm : service.nameEn}
                      fallbackTitle={language === 'am' ? service.nameAm : service.nameEn}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#A19D94]">
                      <span className="text-[#C9A96E]">
                        {t.services.categories[service.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="h-3 w-3" />
                        {service.durationMin} {t.services.minutes}
                      </span>
                    </div>

                    <h2 className="mt-2 font-display text-2xl font-semibold text-[#F8F6F2]">
                      {language === 'am' ? service.nameAm : service.nameEn}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#A19D94]">
                      {language === 'am'
                        ? service.descriptionAm
                        : service.descriptionEn}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                  <div>
                    <span className="text-base font-semibold text-[#F8F6F2] tabular-nums">
                      {service.priceEtb.toLocaleString()} {t.services.etb}
                    </span>
                  </div>
                  <Link
                    to={`/booking?service=${service.id}`}
                    className="inline-flex items-center gap-1.5 border border-[#C9A96E]/50 px-3.5 py-2 text-xs font-semibold text-[#C9A96E] transition-colors hover:bg-[#C9A96E] hover:text-[#0A0A0B] whitespace-nowrap shrink-0"
                  >
                    <span>{t.services.bookService}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
