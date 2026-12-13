import { useRef } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import SafeImage from "./SafeImage";
import { useSite } from "../context/SiteContext";
import { getWhatsAppUrl } from "../lib/business";
import { HERO_PRODUCTS } from "../../shivam-fabricatin/frontend/src/data/heroShowcase.js";

export default function HeroSlider() {
  const { lang, t, navigate } = useSite();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const handleNavigate = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    navigate(href);
  };

  const scrollStrip = (delta: number) => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollBy({
      left: delta,
      behavior: "smooth",
    });
  };

  return (
    <section
      aria-label="SHIVAM FABRICATIN Hero Showcase"
      className="border-b border-border-subtle bg-white text-ink"
    >
      {/* Solid White Hero Heading, Description & Enquiry Buttons */}
      <div className="mx-auto max-w-7xl px-4 pt-7 pb-6 sm:px-6 sm:pt-9 sm:pb-7 lg:px-8 lg:pt-10 lg:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-orange">{t.hero.kicker}</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
              {t.hero.headline}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
              {t.hero.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <motion.a
              href="/contact"
              onClick={(e) => handleNavigate(e, "/contact")}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy whitespace-nowrap shrink-0"
            >
              <span>{t.hero.enquireNowCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>

            <a
              href="/services"
              onClick={(e) => handleNavigate(e, "/services")}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border-2 border-navy bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange whitespace-nowrap shrink-0"
            >
              <span>{t.hero.exploreServicesCta}</span>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border-subtle bg-surface-light px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-orange hover:text-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange whitespace-nowrap shrink-0"
            >
              <MessageCircle
                className="h-4 w-4 text-orange"
                aria-hidden="true"
              />
              <span>{t.hero.whatsappCta}</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Horizontal Auto-Scrolling Product Showcase Inside Hero Section */}
      <div className="border-t border-border-subtle bg-surface-light py-6 sm:py-7">
        <div className="mx-auto mb-4 flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <h2 className="text-sm font-bold tracking-wide text-navy sm:text-base">
              {t.hero.showcaseStripTitle}
            </h2>
            <span className="text-xs font-medium text-ink-muted tabular-nums">
              · {HERO_PRODUCTS.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollStrip(-300)}
              aria-label={t.hero.previousSlide}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border-subtle bg-white text-navy transition-colors hover:border-orange hover:bg-orange hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollStrip(300)}
              aria-label={t.hero.nextSlide}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border-subtle bg-white text-navy transition-colors hover:border-orange hover:bg-orange hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="hero-marquee-wrapper w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="hero-marquee-track">
            {/* Primary Product Set */}
            <div className="flex shrink-0 items-stretch gap-5 pr-5">
              {HERO_PRODUCTS.map((product) => {
                const title = product.name[lang] || product.name.en;
                const label = product.label[lang] || product.label.en;

                return (
                  <motion.a
                    key={product.id}
                    href={product.href}
                    onClick={(e) => handleNavigate(e, product.href)}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="group flex w-[232px] shrink-0 flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-sm transition-colors duration-200 hover:border-orange hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange sm:w-[258px] md:w-[272px] lg:w-[282px]"
                  >
                    <div className="h-44 w-full overflow-hidden bg-surface-light sm:h-48 lg:h-52">
                      <SafeImage
                        src={product.image}
                        alt={title}
                        priority
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between bg-white p-3.5 sm:p-4">
                      <span className="text-xs font-semibold text-orange">
                        {label}
                      </span>
                      <h3 className="mt-1 line-clamp-1 font-display text-base font-bold text-navy transition-colors group-hover:text-orange">
                        {title}
                      </h3>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Duplicate Product Set for Seamless Infinite Right-to-Left Loop */}
            <div
              aria-hidden="true"
              className="flex shrink-0 items-stretch gap-5 pr-5"
            >
              {HERO_PRODUCTS.map((product) => {
                const title = product.name[lang] || product.name.en;
                const label = product.label[lang] || product.label.en;

                return (
                  <motion.a
                    key={`dup-${product.id}`}
                    href={product.href}
                    tabIndex={-1}
                    onClick={(e) => handleNavigate(e, product.href)}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="group flex w-[232px] shrink-0 flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-sm transition-colors duration-200 hover:border-orange hover:shadow-md sm:w-[258px] md:w-[272px] lg:w-[282px]"
                  >
                    <div className="h-44 w-full overflow-hidden bg-surface-light sm:h-48 lg:h-52">
                      <SafeImage
                        src={product.image}
                        alt={title}
                        priority
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between bg-white p-3.5 sm:p-4">
                      <span className="text-xs font-semibold text-orange">
                        {label}
                      </span>
                      <h3 className="mt-1 line-clamp-1 font-display text-base font-bold text-navy transition-colors group-hover:text-orange">
                        {title}
                      </h3>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
