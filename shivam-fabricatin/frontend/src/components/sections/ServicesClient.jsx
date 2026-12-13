"use client";

import ServiceCard from "@/components/ui/ServiceCard";
import WorkingProcessSection from "@/components/sections/WorkingProcessSection";
import { useLanguage } from "@/hooks/useLanguage";
import { SERVICES } from "@/data/services";
import { BUSINESS_INFO } from "@/lib/constants";

export default function ServicesClient() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-orange">
            {BUSINESS_INFO.name} · {BUSINESS_INFO.location}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {t.servicesPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {t.servicesPage.subtitle}
          </p>
        </div>
      </section>

      <section className="bg-surface-light py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <WorkingProcessSection />
    </div>
  );
}
