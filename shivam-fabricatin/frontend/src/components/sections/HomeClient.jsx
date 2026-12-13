"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import HeroSliderSection from "@/components/sections/HeroSliderSection";
import ServiceCard from "@/components/ui/ServiceCard";
import ProductsShowcaseSection from "@/components/sections/ProductsShowcaseSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import WorkingProcessSection from "@/components/sections/WorkingProcessSection";
import GalleryGridWithLightbox from "@/components/sections/GalleryGridWithLightbox";
import LocationMapSection from "@/components/sections/LocationMapSection";
import { FadeIn } from "@/components/MotionProvider";
import { useLanguage } from "@/hooks/useLanguage";
import { SERVICES } from "@/data/services";
import { BUSINESS_INFO, getWhatsAppUrl } from "@/lib/constants";

const FEATURED_SERVICE_SLUGS = [
  "welding-work",
  "main-gate-fabrication",
  "metal-roofing-shed-fabrication",
  "vehicle-repair-maintenance",
  "balcony-railing",
  "industrial-fabrication",
];

export default function HomeClient() {
  const { t } = useLanguage();
  const featuredServices = FEATURED_SERVICE_SLUGS.map((slug) =>
    SERVICES.find((service) => service.slug === slug)
  ).filter(Boolean);

  return (
    <div>
      {/* Hero Section Slider */}
      <HeroSliderSection />

      {/* Services Preview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <FadeIn className="max-w-2xl">
              <p className="text-sm font-semibold text-orange">
                {t.home.servicesKicker}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {t.home.servicesHeading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                {t.home.servicesSubtitle}
              </p>
            </FadeIn>

            <Link
              href="/services"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-navy px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white whitespace-nowrap shrink-0"
            >
              <span>{t.home.viewAllServices}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Products Section: Semi-Circular Clothesline + Horizontal Scroll */}
      <ProductsShowcaseSection />

      {/* Why Choose Us */}
      <WhyChooseUsSection />

      {/* Working Process */}
      <WorkingProcessSection />

      {/* Work Gallery Preview */}
      <section className="bg-surface-light py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <FadeIn className="max-w-2xl">
              <p className="text-sm font-semibold text-orange">
                {t.home.galleryKicker}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {t.home.galleryHeading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                {t.home.gallerySubtitle}
              </p>
            </FadeIn>

            <Link
              href="/gallery"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-navy bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white whitespace-nowrap shrink-0"
            >
              <span>{t.home.viewFullGallery}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <GalleryGridWithLightbox showFilter={false} limit={3} />
        </div>
      </section>

      {/* Customer Enquiry Call-to-Action */}
      <section className="bg-navy py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {t.home.ctaHeading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-200">
                {t.home.ctaDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-surface-light whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
                <span>{t.home.ctaCall}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-hover whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.home.ctaWhatsapp}</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
              >
                <span>{t.home.ctaContact}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section className="bg-surface-light py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LocationMapSection showHeading />
        </div>
      </section>
    </div>
  );
}
