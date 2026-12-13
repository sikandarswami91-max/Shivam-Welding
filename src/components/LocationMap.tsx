import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { useSite } from "../context/SiteContext";
import { BUSINESS_INFO, getWhatsAppUrl } from "../lib/business";

export default function LocationMap({
  showHeading = true,
}: {
  showHeading?: boolean;
}) {
  const { t } = useSite();
  const hasEmbedUrl = Boolean(BUSINESS_INFO.googleMapsEmbedUrl);

  return (
    <div className="rounded-xl border border-border-subtle bg-white p-6 shadow-xs sm:p-8">
      {showHeading && (
        <div className="mb-6">
          <p className="text-sm font-semibold text-orange">
            {t.home.locationKicker}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            {t.contactPage.mapHeading}
          </h2>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-between rounded-lg bg-surface-light p-6 lg:col-span-5">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-ink-muted">
                {t.contactPage.businessNameLabel}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-navy">
                {BUSINESS_INFO.name}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-ink-muted">
                {t.contactPage.locationLabel}
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm font-medium text-ink">
                <MapPin
                  className="h-4 w-4 shrink-0 text-orange"
                  aria-hidden="true"
                />
                <span>{BUSINESS_INFO.location}</span>
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-ink-muted">
                {t.contactPage.phoneLabel}
              </p>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="mt-1 inline-flex items-center gap-2 text-sm font-semibold tabular-nums text-navy hover:text-orange"
              >
                <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light whitespace-nowrap"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{t.contactPage.callButton}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-orange px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-hover whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.contactPage.whatsappButton}</span>
            </a>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-navy bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white whitespace-nowrap"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>{t.contactPage.openInMaps}</span>
            </a>
          </div>
        </div>

        <div className="min-h-[320px] overflow-hidden rounded-lg border border-border-subtle bg-surface-light sm:min-h-[380px] lg:col-span-7">
          {hasEmbedUrl ? (
            <iframe
              title={`${BUSINESS_INFO.name} - ${BUSINESS_INFO.location}`}
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              className="h-full min-h-[320px] w-full border-0 sm:min-h-[380px]"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <div className="flex h-full min-h-64 flex-col items-center justify-center p-8 text-center">
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white">
                <MapPin className="h-6 w-6 text-orange" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-navy">
                {t.contactPage.mapPendingTitle}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
                {t.contactPage.mapPendingDescription}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
