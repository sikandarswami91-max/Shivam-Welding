"use client";

import GalleryGridWithLightbox from "@/components/sections/GalleryGridWithLightbox";
import { useLanguage } from "@/hooks/useLanguage";
import { BUSINESS_INFO } from "@/lib/constants";

export default function GalleryClient() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-orange">
            {BUSINESS_INFO.name} · {BUSINESS_INFO.location}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {t.galleryPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {t.galleryPage.subtitle}
          </p>
        </div>
      </section>

      <section className="bg-surface-light py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-6 rounded-lg border border-border-subtle bg-white px-4 py-3 text-xs text-ink-muted">
            {t.galleryPage.representativeNotice}
          </p>
          <GalleryGridWithLightbox showFilter />
        </div>
      </section>
    </div>
  );
}
