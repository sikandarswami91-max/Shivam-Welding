"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import { useLanguage } from "@/hooks/useLanguage";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  getGalleryCategoryLabel,
} from "@/data/gallery";

export default function GalleryGridWithLightbox({ showFilter = true, limit = null }) {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeIndex, setActiveIndex] = useState(null);

  const filteredItems =
    selectedCategory === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.categoryId === selectedCategory);

  const visibleItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, closeLightbox, showNext, showPrevious]);

  const activeItem =
    activeIndex !== null && visibleItems[activeIndex]
      ? visibleItems[activeIndex]
      : null;

  return (
    <div>
      {showFilter && (
        <div
          role="tablist"
          aria-label="Gallery category filter"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setActiveIndex(null);
            }}
            className={`min-h-10 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              selectedCategory === "all"
                ? "bg-navy text-white"
                : "border border-border-subtle bg-white text-ink hover:bg-surface-light"
            }`}
          >
            {t.galleryPage.allCategories}
          </button>

          {GALLERY_CATEGORIES.map((category) => {
            const label = category.label[lang] || category.label.en;
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(category.id);
                  setActiveIndex(null);
                }}
                className={`min-h-10 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? "bg-navy text-white"
                    : "border border-border-subtle bg-white text-ink hover:bg-surface-light"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item, idx) => {
          const title = item.title[lang] || item.title.en;
          const description = item.description[lang] || item.description.en;
          const categoryLabel = getGalleryCategoryLabel(item.categoryId, lang);

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-white text-left shadow-xs transition-shadow hover:shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-light">
                <SafeImage
                  src={item.image}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-navy/60 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-navy shadow-sm">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>

              <div className="p-5">
                <p className="text-xs font-semibold text-orange">
                  {categoryLabel}
                </p>
                <h3 className="mt-1 text-base font-bold text-navy">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {description}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title[lang] || activeItem.title.en}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/90 p-4 backdrop-blur-xs"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={t.galleryPage.close}
                className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy/85 text-white transition-colors hover:bg-orange cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-navy-dark">
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.title[lang] || activeItem.title.en}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col gap-4 border-t border-border-subtle bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold text-orange">
                    {getGalleryCategoryLabel(activeItem.categoryId, lang)}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-navy">
                    {activeItem.title[lang] || activeItem.title.en}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {activeItem.description[lang] || activeItem.description.en}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label={t.galleryPage.previous}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-surface-light text-navy transition-colors hover:bg-navy hover:text-white cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={t.galleryPage.next}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-surface-light text-navy transition-colors hover:bg-navy hover:text-white cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
