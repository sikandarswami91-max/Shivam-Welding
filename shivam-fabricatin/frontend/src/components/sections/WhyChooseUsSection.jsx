"use client";

import {
  CheckCircle2,
  Compass,
  Hammer,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import { FadeIn } from "@/components/MotionProvider";
import { useLanguage } from "@/hooks/useLanguage";

const WHY_ICONS = [
  ShieldCheck,
  Hammer,
  Compass,
  CheckCircle2,
  Users,
  Layers,
];

export default function WhyChooseUsSection() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-border-subtle bg-surface-light py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-2xl">
          <p className="text-sm font-semibold text-orange">
            {t.home.whyKicker}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {t.home.whyHeading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {t.home.whySubtitle}
          </p>
        </FadeIn>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.whyItems.map((item, index) => {
            const Icon = WHY_ICONS[index] || ShieldCheck;
            return (
              <FadeIn key={item.title} delay={index * 0.05}>
                <div className="flex h-full flex-col rounded-xl border border-border-subtle bg-white p-6 shadow-xs transition-shadow hover:shadow-md">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-white">
                    <Icon className="h-5 w-5 text-orange" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
