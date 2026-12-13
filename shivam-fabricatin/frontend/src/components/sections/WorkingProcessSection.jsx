"use client";

import {
  CheckSquare,
  ClipboardList,
  Flame,
  MessageSquare,
  PhoneCall,
  Truck,
} from "lucide-react";
import { FadeIn } from "@/components/MotionProvider";
import { useLanguage } from "@/hooks/useLanguage";

const STEP_ICONS = [
  PhoneCall,
  MessageSquare,
  ClipboardList,
  Flame,
  CheckSquare,
  Truck,
];

export default function WorkingProcessSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-2xl">
          <p className="text-sm font-semibold text-orange">
            {t.home.processKicker}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {t.home.processHeading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {t.home.processSubtitle}
          </p>
        </FadeIn>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.processSteps.map((step, index) => {
            const Icon = STEP_ICONS[index] || ClipboardList;
            return (
              <FadeIn key={step.step} delay={index * 0.05}>
                <div className="flex h-full flex-col rounded-xl border border-border-subtle bg-surface-light p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-bold tabular-nums text-orange">
                      {step.step}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-navy border border-border-subtle">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {step.description}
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
