import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Phone, Scissors } from 'lucide-react';
import { motion } from 'motion/react';
import {
  SAMPLE_TESTIMONIALS,
  STUDIO_ASSETS,
} from '../data/initialData';
import { useSalon } from '../context/SalonContext';
import { ResilientImage } from '../components/ResilientImage';
import { EthiopianDivider } from '../components/EthiopianDivider';
import { DeveloperSection } from '../components/DeveloperSection';

export function HomePage() {
  const { language, t, services, gallery, settings } = useSalon();

  const featuredServices = services.filter((s) => s.featured).slice(0, 4);
  const previewGallery = gallery.slice(0, 3);

  const pillars = [
    {
      num: '01',
      title: t.home.pillar1Title,
      desc: t.home.pillar1Desc,
    },
    {
      num: '02',
      title: t.home.pillar2Title,
      desc: t.home.pillar2Desc,
    },
    {
      num: '03',
      title: t.home.pillar3Title,
      desc: t.home.pillar3Desc,
    },
    {
      num: '04',
      title: t.home.pillar4Title,
      desc: t.home.pillar4Desc,
    },
  ];

  return (
    <div>
      {/* 1. CINEMATIC HERO */}
      <section className="relative flex min-h-[84vh] items-center overflow-hidden border-b border-white/10 bg-[#0A0A0B]">
        {/* Background Photography with Left/Bottom Contrast Scrim */}
        <div className="absolute inset-0">
          <img
            src={STUDIO_ASSETS.heroSalon}
            alt="AURA HABESHA luxury men's grooming studio interior in Addis Ababa"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-left"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/95 via-[#0A0A0B]/78 to-[#0A0A0B]/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-[#0A0A0B]/40"
          />
        </div>

        {/* Subtle Ethiopian geometric corner frame accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-8 hidden h-20 w-20 border-r border-t border-[#C9A96E]/35 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-8 left-8 hidden h-20 w-20 border-b border-l border-[#C9A96E]/35 lg:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 lg:py-32">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs font-medium tracking-[0.22em] text-[#C9A96E] uppercase"
            >
              {t.hero.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-tight text-[#F8F6F2] text-balance"
            >
              {t.hero.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-base leading-relaxed text-[#D8D4CC] sm:text-lg max-w-xl"
            >
              {t.hero.supporting}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-display text-lg italic tracking-wide text-[#C9A96E]"
            >
              {t.brand.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/booking"
                className="inline-flex items-center gap-2.5 bg-[#C9A96E] px-6 py-3.5 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C792] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E] whitespace-nowrap shrink-0"
              >
                <Calendar className="h-4 w-4" />
                <span>{t.hero.bookBtn}</span>
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center gap-2.5 border border-white/25 bg-[#0A0A0B]/60 px-6 py-3.5 text-sm font-medium text-[#F8F6F2] backdrop-blur-sm transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E] whitespace-nowrap shrink-0"
              >
                <span>{t.hero.exploreBtn}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED SERVICES */}
      <section className="border-b border-white/10 bg-[#0A0A0B] py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#C9A96E] uppercase">
                {t.home.featuredEyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#F8F6F2] sm:text-4xl text-balance">
                {t.home.featuredTitle}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A19D94] sm:text-base">
                {t.home.featuredSubtitle}
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 border-b border-[#C9A96E]/60 pb-1 text-sm font-medium text-[#C9A96E] transition-colors hover:border-[#E2C792] hover:text-[#E2C792] whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>{t.home.viewAllServices}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between border border-white/10 bg-[#121215] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C9A96E]/50"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden border-b border-white/10">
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

                    <h3 className="mt-2.5 font-display text-xl font-semibold text-[#F8F6F2]">
                      {language === 'am' ? service.nameAm : service.nameEn}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#A19D94] line-clamp-3">
                      {language === 'am'
                        ? service.descriptionAm
                        : service.descriptionEn}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                  <span className="text-sm font-semibold text-[#F8F6F2] tabular-nums">
                    {service.priceEtb.toLocaleString()} {t.services.etb}
                  </span>
                  <Link
                    to={`/booking?service=${service.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9A96E] hover:text-[#E2C792] whitespace-nowrap shrink-0"
                  >
                    <span>{t.services.bookService}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#7D7970]">
            {t.home.demoPriceBadge}
          </p>
        </div>
      </section>

      {/* 3. WHY CHOOSE AURA HABESHA & GROOMING EXPERIENCE */}
      <section className="border-b border-white/10 bg-[#0E0E11] py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            {/* Editorial Visual Stack */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
              <div className="overflow-hidden border border-white/10 bg-[#121215]">
                <ResilientImage
                  src={STUDIO_ASSETS.beardHotTowel}
                  alt="Hot towel shave and precision beard sculpting at AURA HABESHA"
                  fallbackTitle="Hot Towel Shave Ritual"
                  className="h-full min-h-[280px] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden border border-white/10 bg-[#121215] sm:mt-8">
                <ResilientImage
                  src={STUDIO_ASSETS.facialSkincare}
                  alt="Men's restorative facial care at AURA HABESHA"
                  fallbackTitle="Men's Facial Care"
                  className="h-full min-h-[280px] w-full object-cover"
                />
              </div>
            </div>

            {/* Grooming Experience Pillars */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.2em] text-[#C9A96E] uppercase">
                {t.home.experienceEyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#F8F6F2] sm:text-4xl text-balance">
                {t.home.experienceTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A19D94] sm:text-base">
                {t.home.experienceBody}
              </p>

              <EthiopianDivider className="my-8" />

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {pillars.map((pillar) => (
                  <div key={pillar.num} className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-[#C9A96E] tabular-nums">
                        {pillar.num}.
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[#F8F6F2]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#A19D94]">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED HAIRSTYLES & GALLERY PREVIEW */}
      <section className="border-b border-white/10 bg-[#0A0A0B] py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#C9A96E] uppercase">
                {t.home.stylesEyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#F8F6F2] sm:text-4xl text-balance">
                {t.home.stylesTitle}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A19D94] sm:text-base">
                {t.home.stylesSubtitle}
              </p>
            </div>

            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 border border-[#C9A96E]/50 px-5 py-2.5 text-sm font-medium text-[#C9A96E] transition-colors hover:bg-[#C9A96E] hover:text-[#0A0A0B] whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <Scissors className="h-4 w-4" />
              <span>{t.home.viewFullGallery}</span>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {previewGallery.map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group relative overflow-hidden border border-white/10 bg-[#121215]"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <ResilientImage
                    src={item.imageUrl}
                    alt={language === 'am' ? item.titleAm : item.titleEn}
                    fallbackTitle={language === 'am' ? item.titleAm : item.titleEn}
                    className={`h-full w-full object-cover ${
                      item.imageFocus || 'object-top'
                    } transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/92 via-[#0A0A0B]/25 to-transparent"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs text-[#C9A96E]">
                    {t.gallery.categories[item.category]}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#F8F6F2]">
                    {language === 'am' ? item.titleAm : item.titleEn}
                  </h3>
                  <p className="mt-1 text-xs text-[#D8D4CC] line-clamp-2">
                    {language === 'am' ? item.captionAm : item.captionEn}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SAMPLE TESTIMONIALS (CLEARLY LABELLED DEMONSTRATION) */}
      <section className="border-b border-white/10 bg-[#0E0E11] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C9A96E] uppercase">
              {t.home.testimonialsEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#F8F6F2] sm:text-4xl text-balance">
              {t.home.testimonialsTitle}
            </h2>
            <p className="mt-3 text-sm text-[#A19D94]">
              {t.home.testimonialsNotice}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between border border-white/10 bg-[#121215] p-7"
              >
                <div>
                  <p className="text-xs text-[#C9A96E]">
                    {language === 'am' ? item.sampleLabelAm : item.sampleLabelEn}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#E8E4DC]">
                    {language === 'am' ? item.quoteAm : item.quoteEn}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-sm font-medium text-[#F8F6F2]">
                    {language === 'am' ? item.clientLabelAm : item.clientLabelEn}
                  </p>
                  <p className="mt-0.5 text-xs text-[#8E8A81]">
                    {language === 'am' ? item.serviceAm : item.serviceEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MEET THE DEVELOPER */}
      <DeveloperSection />

      {/* 7. APPOINTMENT CALL TO ACTION */}
      <section className="border-t border-white/10 bg-[#121215] py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <EthiopianDivider className="mx-auto mb-8 max-w-xs" />
          <h2 className="font-display text-3xl font-semibold text-[#F8F6F2] sm:text-5xl text-balance">
            {t.home.ctaTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#A19D94] sm:text-base">
            {t.home.ctaBody}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 bg-[#C9A96E] px-7 py-3.5 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C792] whitespace-nowrap shrink-0"
            >
              <Calendar className="h-4 w-4" />
              <span>{t.home.ctaButton}</span>
            </Link>

            <a
              href={`tel:${settings.phone}`}
              className="inline-flex items-center gap-2 border border-white/20 px-6 py-3.5 text-sm font-medium text-[#F8F6F2] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#C9A96E]" />
              <span>{settings.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
