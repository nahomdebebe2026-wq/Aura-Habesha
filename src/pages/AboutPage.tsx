import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STUDIO_ASSETS } from '../data/initialData';
import { useSalon } from '../context/SalonContext';
import { ResilientImage } from '../components/ResilientImage';
import { EthiopianDivider } from '../components/EthiopianDivider';
import { BrandLogo } from '../components/BrandLogo';

export function AboutPage() {
  const { t } = useSalon();

  const philosophies = [
    {
      num: '01',
      title: t.about.philosophy1Title,
      desc: t.about.philosophy1Desc,
    },
    {
      num: '02',
      title: t.about.philosophy2Title,
      desc: t.about.philosophy2Desc,
    },
    {
      num: '03',
      title: t.about.philosophy3Title,
      desc: t.about.philosophy3Desc,
    },
  ];

  return (
    <div className="bg-[#0A0A0B] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Intro */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[#C9A96E] uppercase">
            {t.about.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-[#F8F6F2] sm:text-5xl text-balance">
            {t.about.title}
          </h1>
          <p className="mt-4 font-display text-xl italic text-[#C9A96E]">
            {t.about.subtitle}
          </p>
        </div>

        {/* Brand Story Split */}
        <section className="mt-14 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="overflow-hidden border border-white/10 bg-[#121215] lg:col-span-6">
            <ResilientImage
              src={STUDIO_ASSETS.heroSalon}
              alt="AURA HABESHA studio environment in Addis Ababa"
              fallbackTitle="AURA HABESHA"
              className="h-full min-h-[340px] w-full object-cover object-left"
            />
          </div>

          <div className="flex flex-col justify-between border border-white/10 bg-[#121215] p-8 lg:col-span-6 lg:p-10">
            <div>
              <BrandLogo showAmharic />
              <p className="mt-8 text-xs font-medium tracking-[0.18em] text-[#C9A96E] uppercase">
                {t.about.storyEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#F8F6F2]">
                {t.about.storyTitle}
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#D8D4CC] sm:text-base">
                {t.about.storyParagraph1}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#A19D94] sm:text-base">
                {t.about.storyParagraph2}
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-medium tracking-[0.16em] text-[#C9A96E] uppercase">
                {t.about.standardsTitle}
              </p>
              <p className="mt-2 text-sm text-[#A19D94]">
                {t.about.standardsBody}
              </p>
            </div>
          </div>
        </section>

        <EthiopianDivider className="my-16" />

        {/* Philosophy Pillars */}
        <section>
          <h2 className="font-display text-3xl font-semibold text-[#F8F6F2] sm:text-4xl">
            {t.about.philosophyTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {philosophies.map((item) => (
              <div
                key={item.num}
                className="border border-white/10 bg-[#121215] p-7"
              >
                <span className="font-mono text-xs text-[#C9A96E] tabular-nums">
                  {item.num}.
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#F8F6F2]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A19D94]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 bg-[#C9A96E] px-6 py-3 text-sm font-semibold text-[#0A0A0B] hover:bg-[#E2C792]"
            >
              <span>{t.nav.bookNow}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 text-sm font-medium text-[#F8F6F2] hover:border-[#C9A96E] hover:text-[#C9A96E]"
            >
              <span>{t.hero.exploreBtn}</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
