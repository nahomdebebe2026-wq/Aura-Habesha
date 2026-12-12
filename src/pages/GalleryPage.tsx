import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSalon } from '../context/SalonContext';
import { GalleryCategory, GalleryItem } from '../types/salon';
import { ResilientImage } from '../components/ResilientImage';

type GalleryFilter = 'all' | GalleryCategory;

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Modern Fades',
  'Classic Cuts',
  'Beard Styles',
  'Afro Hairstyles',
  'Professional Looks',
  'Trending Hairstyles',
];

export function GalleryPage() {
  const { language, t, gallery } = useSalon();
  const [selectedCategory, setSelectedCategory] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'all'
      ? gallery
      : gallery.filter((item) => item.category === selectedCategory);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  return (
    <div className="bg-[#0A0A0B] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[#C9A96E] uppercase">
            {t.gallery.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-[#F8F6F2] sm:text-5xl text-balance">
            {t.gallery.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A19D94]">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Filter Controls */}
        <div
          role="tablist"
          aria-label="Gallery Categories"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/10 pb-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => {
              setSelectedCategory('all');
              setLightboxIndex(null);
            }}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#C9A96E] text-[#0A0A0B] font-semibold'
                : 'border border-white/15 bg-[#121215] text-[#D8D4CC] hover:border-[#C9A96E]/60'
            }`}
          >
            {t.gallery.all}
          </button>

          {GALLERY_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#C9A96E] text-[#0A0A0B] font-semibold'
                    : 'border border-white/15 bg-[#121215] text-[#D8D4CC] hover:border-[#C9A96E]/60'
                }`}
              >
                {t.gallery.categories[category]}
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry-Style Layout */}
        <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => {
            const aspect =
              item.aspectClass === 'tall'
                ? 'aspect-[3/4]'
                : item.aspectClass === 'wide'
                ? 'aspect-[4/3]'
                : 'aspect-square';
            return (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group relative break-inside-avoid overflow-hidden border border-white/10 bg-[#121215]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${
                    language === 'am' ? item.titleAm : item.titleEn
                  }`}
                  className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
                >
                  <div className={`${aspect} overflow-hidden`}>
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
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/92 via-transparent to-transparent"
                  />
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-white/20 bg-[#0A0A0B]/70 text-[#F8F6F2] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                  <figcaption className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-xs text-[#C9A96E]">
                      {t.gallery.categories[item.category]}
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold text-[#F8F6F2]">
                      {language === 'am' ? item.titleAm : item.titleEn}
                    </p>
                    <p className="mt-1 text-xs text-[#D8D4CC] line-clamp-2">
                      {language === 'am' ? item.captionAm : item.captionEn}
                    </p>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={language === 'am' ? activeItem.titleAm : activeItem.titleEn}
            onClick={() => setLightboxIndex(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden border border-white/15 bg-[#121215] md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.gallery.close}
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center border border-white/15 bg-[#0A0A0B]/80 text-[#F8F6F2] hover:border-[#C9A96E] hover:text-[#C9A96E] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[4/3] md:aspect-auto md:col-span-7 bg-[#0A0A0B]">
                <ResilientImage
                  src={activeItem.imageUrl}
                  alt={language === 'am' ? activeItem.titleAm : activeItem.titleEn}
                  fallbackTitle={
                    language === 'am' ? activeItem.titleAm : activeItem.titleEn
                  }
                  className={`h-full max-h-[75vh] w-full object-cover ${
                    activeItem.imageFocus || 'object-top'
                  }`}
                />
              </div>

              <div className="flex flex-col justify-between p-7 md:col-span-5">
                <div>
                  <p className="text-xs text-[#C9A96E]">
                    {t.gallery.categories[activeItem.category]}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#F8F6F2]">
                    {language === 'am' ? activeItem.titleAm : activeItem.titleEn}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#A19D94]">
                    {language === 'am'
                      ? activeItem.captionAm
                      : activeItem.captionEn}
                  </p>
                </div>

                <div className="mt-8 space-y-4 border-t border-white/10 pt-5">
                  <Link
                    to="/booking"
                    onClick={() => setLightboxIndex(null)}
                    className="flex w-full items-center justify-center bg-[#C9A96E] px-5 py-3 text-sm font-semibold text-[#0A0A0B] hover:bg-[#E2C792]"
                  >
                    {t.gallery.bookThisLook}
                  </Link>

                  {filteredItems.length > 1 && (
                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex - 1 + filteredItems.length) %
                              filteredItems.length
                          )
                        }
                        className="inline-flex items-center gap-1.5 border border-white/15 px-3.5 py-2 text-xs text-[#D8D4CC] hover:border-[#C9A96E] cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span>{t.gallery.prev}</span>
                      </button>
                      <span className="text-xs text-[#7D7970] tabular-nums">
                        {lightboxIndex + 1} / {filteredItems.length}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex + 1) % filteredItems.length
                          )
                        }
                        className="inline-flex items-center gap-1.5 border border-white/15 px-3.5 py-2 text-xs text-[#D8D4CC] hover:border-[#C9A96E] cursor-pointer"
                      >
                        <span>{t.gallery.next}</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
