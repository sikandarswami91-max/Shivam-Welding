import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
} from "lucide-react";
import SafeImage from "../components/SafeImage";
import ServiceCard from "../components/ServiceCard";
import NotFoundPage from "./NotFoundPage";
import { useSite } from "../context/SiteContext";
import {
  getServiceBySlug,
  SERVICES,
} from "../../shivam-fabricatin/frontend/src/data/services.js";
import { BUSINESS_INFO, getServiceWhatsAppUrl } from "../lib/business";

export default function ServiceDetailPage({ slug }: { slug: string }) {
  const { lang, t, navigate } = useSite();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const title = service.title[lang] || service.title.en;
  const shortDescription =
    service.shortDescription[lang] || service.shortDescription.en;
  const overview = service.overview[lang] || service.overview.en;
  const features = service.features[lang] || service.features.en;
  const relatedServices = SERVICES.filter((item) =>
    service.related?.includes(item.slug)
  );

  return (
    <div>
      <section className="bg-navy py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              navigate("/services");
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-orange"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.servicesPage.backToServices}</span>
          </a>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200">
            {shortDescription}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="relative min-h-72 overflow-hidden rounded-xl border border-border-subtle bg-surface-light lg:col-span-6">
              <SafeImage
                src={service.image}
                alt={`${title} - ${BUSINESS_INFO.name}`}
                priority
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <h2 className="text-2xl font-bold text-navy">
                {t.servicesPage.overviewHeading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                {overview}
              </p>

              <h3 className="mt-8 text-lg font-bold text-navy">
                {t.servicesPage.featuresHeading}
              </h3>
              <ul className="mt-4 space-y-3">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={getServiceWhatsAppUrl(service.title.en)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-hover whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.servicesPage.whatsappEnquiry}</span>
                </a>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-navy bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{t.home.ctaCall}</span>
                </a>

                <a
                  href={`/contact?service=${encodeURIComponent(service.title.en)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(
                      `/contact?service=${encodeURIComponent(service.title.en)}`
                    );
                  }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light whitespace-nowrap"
                >
                  <span>{t.servicesPage.enquireServiceCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section className="bg-surface-light py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-navy">
              {t.servicesPage.relatedHeading}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((rel) => (
                <ServiceCard key={rel.slug} service={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
