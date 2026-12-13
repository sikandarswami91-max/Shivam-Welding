"use client";

import { MapPin, MessageCircle, Phone } from "lucide-react";
import ContactForm from "@/components/sections/ContactForm";
import LocationMapSection from "@/components/sections/LocationMapSection";
import { useLanguage } from "@/hooks/useLanguage";
import { BUSINESS_INFO, getWhatsAppUrl } from "@/lib/constants";

export default function ContactClient({ defaultService = "" }) {
  const { t } = useLanguage();

  return (
    <div>
      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-orange">
            {BUSINESS_INFO.name} · {BUSINESS_INFO.location}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {t.contactPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {t.contactPage.subtitle}
          </p>
        </div>
      </section>

      <section className="bg-surface-light py-14 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-border-subtle bg-white p-6 shadow-xs sm:p-8">
                <h2 className="text-xl font-bold text-navy">
                  {t.contactPage.directContactHeading}
                </h2>

                <dl className="mt-6 space-y-5 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">
                      {t.contactPage.businessNameLabel}
                    </dt>
                    <dd className="mt-1 font-display text-lg font-bold text-navy">
                      {BUSINESS_INFO.name}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">
                      {t.contactPage.locationLabel}
                    </dt>
                    <dd className="mt-1 flex items-center gap-2 font-medium text-ink">
                      <MapPin
                        className="h-4 w-4 text-orange"
                        aria-hidden="true"
                      />
                      <span>{BUSINESS_INFO.location}</span>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">
                      {t.contactPage.phoneLabel}
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="inline-flex items-center gap-2 font-semibold tabular-nums text-navy hover:text-orange"
                      >
                        <Phone
                          className="h-4 w-4 text-orange"
                          aria-hidden="true"
                        />
                        <span>{BUSINESS_INFO.phoneDisplay}</span>
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">
                      {t.contactPage.whatsappLabel}
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-semibold tabular-nums text-navy hover:text-orange"
                      >
                        <MessageCircle
                          className="h-4 w-4 text-orange"
                          aria-hidden="true"
                        />
                        <span>{BUSINESS_INFO.phoneDisplay}</span>
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap gap-3 border-t border-border-subtle pt-6">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contactPage.callButton}</span>
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-orange px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-hover whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contactPage.whatsappButton}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm defaultService={defaultService} />
            </div>
          </div>

          <LocationMapSection showHeading />
        </div>
      </section>
    </div>
  );
}
