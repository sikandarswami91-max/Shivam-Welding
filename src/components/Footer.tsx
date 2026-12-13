import { MapPin, MessageCircle, Phone } from "lucide-react";
import { useSite } from "../context/SiteContext";
import { BUSINESS_INFO, getWhatsAppUrl } from "../lib/business";
import { SERVICES } from "../../shivam-fabricatin/frontend/src/data/services.js";

export default function Footer() {
  const { lang, t, navigate } = useSite();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/products", label: t.nav.products },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/contact", label: t.nav.contact },
  ];

  const FOOTER_SERVICE_SLUGS = [
    "welding-work",
    "main-gate-fabrication",
    "metal-roofing-shed-fabrication",
    "vehicle-repair-maintenance",
    "balcony-railing",
    "industrial-fabrication",
  ];
  const featuredServices = FOOTER_SERVICE_SLUGS.map((slug) =>
    SERVICES.find((service) => service.slug === slug)
  ).filter((item): item is (typeof SERVICES)[number] => Boolean(item));

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigate(href);
  };

  return (
    <footer className="border-t border-navy-dark bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a
              href="/"
              onClick={(e) => go(e, "/")}
              aria-label={BUSINESS_INFO.name}
              className="inline-block rounded-full bg-white p-0.5 shadow-md transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
            >
              <img
                src="/images/logo/shivam-fabricatin-logo.webp"
                alt="SHIVAM FABRICATIN - Welding & Metal Fabrication, Gujarat"
                className="h-20 w-20 rounded-full object-contain sm:h-24 sm:w-24"
              />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-white">
              {t.footer.quickLinks}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => go(e, link.href)}
                    className="transition-colors hover:text-orange"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-white">
              {t.footer.servicesTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {featuredServices.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => go(e, `/services/${service.slug}`)}
                    className="transition-colors hover:text-orange"
                  >
                    {service.title[lang] || service.title.en}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-white">
              {t.footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                  aria-hidden="true"
                />
                <span>{BUSINESS_INFO.location}</span>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-orange"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-orange"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-orange"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-orange"
                    aria-hidden="true"
                  />
                  <span>
                    WhatsApp:{" "}
                    <span className="tabular-nums">
                      {BUSINESS_INFO.phoneDisplay}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. {t.footer.rights}
          </p>
          <p>{BUSINESS_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
