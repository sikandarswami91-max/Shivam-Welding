"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import { FadeIn } from "@/components/MotionProvider";
import { useLanguage } from "@/hooks/useLanguage";
import { BUSINESS_INFO, getWhatsAppUrl } from "@/lib/constants";

export default function AboutClient() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-orange">
            {BUSINESS_INFO.name} · {BUSINESS_INFO.location}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {t.aboutPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {t.aboutPage.subtitle}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <FadeIn className="flex flex-col justify-center lg:col-span-6">
              <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                {t.aboutPage.introTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {t.aboutPage.introP1}
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                {t.aboutPage.introP2}
              </p>
            </FadeIn>

            <FadeIn className="relative min-h-72 overflow-hidden rounded-xl border border-border-subtle bg-surface-light lg:col-span-6">
              <SafeImage
                src="/images/hero/about-workshop.jpg"
                alt="Welding and metal fabrication workshop - SHIVAM FABRICATIN"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </FadeIn>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <FadeIn className="rounded-xl border border-border-subtle bg-surface-light p-6 sm:p-8">
              <h2 className="text-xl font-bold text-navy">
                {t.aboutPage.workmanshipTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {t.aboutPage.workmanshipP1}
              </p>
            </FadeIn>

            <FadeIn
              delay={0.05}
              className="rounded-xl border border-border-subtle bg-surface-light p-6 sm:p-8"
            >
              <h2 className="text-xl font-bold text-navy">
                {t.aboutPage.customerTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {t.aboutPage.customerP1}
              </p>
            </FadeIn>
          </div>

          <div className="mt-14 grid items-stretch gap-10 lg:grid-cols-12">
            <FadeIn className="relative min-h-72 overflow-hidden rounded-xl border border-border-subtle bg-surface-light lg:col-span-5">
              <SafeImage
                src="/images/hero/about-shed.jpg"
                alt="Structural steel shed framework fabricated in Gujarat"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </FadeIn>

            <FadeIn className="flex flex-col justify-center lg:col-span-7">
              <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                {t.aboutPage.projectsTitle}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {t.aboutPage.projectTypes.map((projectType) => (
                  <li
                    key={projectType}
                    className="flex items-start gap-2.5 rounded-lg border border-border-subtle bg-white p-3.5 text-sm font-medium text-ink"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                      aria-hidden="true"
                    />
                    <span>{projectType}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      <WhyChooseUsSection />

      <section className="bg-navy py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.aboutPage.ctaHeading}
            </h2>
            <p className="mt-2 text-base text-slate-200">
              {t.aboutPage.ctaText}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-surface-light whitespace-nowrap"
            >
              <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
              <span>{t.home.ctaCall}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-hover whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.home.ctaWhatsapp}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 whitespace-nowrap"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
