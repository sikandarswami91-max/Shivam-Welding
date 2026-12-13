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
import { getProductWhatsAppUrl } from "../lib/business";
import {
  CLOTHESLINE_PRODUCTS,
  getCategoryLabel,
  getProductBySlug,
  MARQUEE_SHOWCASE_PRODUCTS,
} from "../../shivam-fabricatin/frontend/src/data/products.js";

function HangingClip() {
  return (
    <svg
      width="24"
      height="28"
      viewBox="0 0 24 28"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none mx-auto block drop-shadow-xs"
    >
      {/* Wire grip loop */}
      <circle
        cx="12"
        cy="6"
        r="3.2"
        fill="#F47B20"
        stroke="#142B45"
        strokeWidth="1.5"
      />
      {/* Metallic clamp body */}
      <rect
        x="8"
        y="8"
        width="8"
        height="17"
        rx="2"
        fill="#142B45"
      />
      <rect
        x="10.2"
        y="10"
        width="3.6"
        height="7"
        rx="1"
        fill="#CBD5E1"
      />
      {/* Orange gripping jaw */}
      <rect
        x="6.5"
        y="21"
        width="11"
        height="4.5"
        rx="1.5"
        fill="#F47B20"
      />
    </svg>
  );
}

interface ResolvedShowcaseItem {
  slug: string;
  title: string;
  enName: string;
  image: string;
  description: string;
  categoryLabel: string;
  categoryEn: string;
  serviceQuery: string;
}

export default function ProductsShowcaseSection() {
  const { lang, t, navigate } = useSite();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const handleNavigate = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    navigate(href);
  };

  const scrollMarquee = (delta: number) => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollBy({
      left: delta,
      behavior: "smooth",
    });
  };

  const resolveItems = (
    list: Array<{ slug: string; name: { en: string; gu: string } }>
  ): ResolvedShowcaseItem[] =>
    list
      .map((entry) => {
        const prod = getProductBySlug(entry.slug);
        if (!prod) return null;
        return {
          slug: prod.slug,
          title: entry.name[lang] || entry.name.en,
          enName: entry.name.en || prod.name.en,
          image: prod.image,
          description: prod.description[lang] || prod.description.en,
          categoryLabel: getCategoryLabel(prod.categoryId, lang),
          categoryEn: getCategoryLabel(prod.categoryId, "en"),
          serviceQuery: prod.serviceQuery || "Main Gate Fabrication",
        };
      })
      .filter((item): item is ResolvedShowcaseItem => Boolean(item));

  const clotheslineItems = resolveItems(CLOTHESLINE_PRODUCTS);
  const tabletClotheslineItems = clotheslineItems.slice(0, 5);
  const mobileClotheslineItems = clotheslineItems.slice(0, 6);
  const marqueeItems = resolveItems(MARQUEE_SHOWCASE_PRODUCTS);

  const renderMarqueeCard = (
    item: ResolvedShowcaseItem,
    keyPrefix: string,
    isDuplicate = false
  ) => (
    <motion.article
      key={`${keyPrefix}-${item.slug}`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="group flex w-[256px] shrink-0 flex-col overflow-hidden rounded-xl border border-[#142B45]/12 bg-white shadow-xs transition-all duration-200 hover:border-[#F47B20] hover:shadow-md sm:w-[274px] md:w-[288px]"
    >
      <a
        href={`/products/${item.slug}`}
        tabIndex={isDuplicate ? -1 : undefined}
        onClick={(e) => handleNavigate(e, `/products/${item.slug}`)}
        className="block aspect-[4/3] w-full overflow-hidden bg-[#F5F1E8]"
      >
        <SafeImage
          src={item.image}
          alt={item.title}
          priority
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </a>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-semibold text-[#F47B20]">
          {item.categoryLabel}
        </span>
        <h3 className="mt-1 line-clamp-1 font-display text-base font-bold text-[#142B45]">
          <a
            href={`/products/${item.slug}`}
            tabIndex={isDuplicate ? -1 : undefined}
            onClick={(e) => handleNavigate(e, `/products/${item.slug}`)}
            className="transition-colors hover:text-[#F47B20]"
          >
            {item.title}
          </a>
        </h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-ink-muted">
          {item.description}
        </p>

        <div className="mt-3.5 flex items-center gap-2 border-t border-[#142B45]/10 pt-3">
          <a
            href={`/contact?service=${encodeURIComponent(item.serviceQuery)}`}
            tabIndex={isDuplicate ? -1 : undefined}
            onClick={(e) =>
              handleNavigate(
                e,
                `/contact?service=${encodeURIComponent(item.serviceQuery)}`
              )
            }
            className="inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-lg bg-[#142B45] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D3B5E] whitespace-nowrap"
          >
            <span>{t.home.enquireProduct}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={getProductWhatsAppUrl(item.enName, item.categoryEn)}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isDuplicate ? -1 : undefined}
            aria-label={`WhatsApp enquiry for ${item.enName}`}
            className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg bg-[#F47B20] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#DC6812] whitespace-nowrap"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.article>
  );

  return (
    <section
      id="products-section"
      aria-label="SHIVAM FABRICATIN Fabrication Products Showcase"
      className="border-y border-[#142B45]/10 bg-[#F5F1E8] py-16 sm:py-20"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F47B20]">
              {t.home.productsKicker}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#142B45] sm:text-4xl">
              {t.home.productsHeading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {t.home.productsSubtitle}
            </p>
          </div>

          <a
            href="/products"
            onClick={(e) => handleNavigate(e, "/products")}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#142B45] bg-white px-4 py-2.5 text-sm font-semibold text-[#142B45] transition-colors hover:bg-[#142B45] hover:text-white whitespace-nowrap shrink-0"
          >
            <span>{t.home.viewAllProducts}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* 1. Upward-Facing Semi-Circular Clothesline Display — Desktop (7 Hanging Products) */}
        <div className="relative mt-10 hidden lg:block">
          <div className="relative h-[388px] w-full">
            {/* Tension Anchor Posts */}
            <div
              aria-hidden="true"
              className="absolute top-1 left-[1.6%] z-10 flex flex-col items-center"
            >
              <div className="h-5 w-5 rounded-full border-2 border-[#142B45] bg-[#F47B20] shadow-xs" />
              <div className="h-10 w-1.5 rounded-b bg-[#142B45]" />
            </div>
            <div
              aria-hidden="true"
              className="absolute top-1 right-[1.6%] z-10 flex flex-col items-center"
            >
              <div className="h-5 w-5 rounded-full border-2 border-[#142B45] bg-[#F47B20] shadow-xs" />
              <div className="h-10 w-1.5 rounded-b bg-[#142B45]" />
            </div>

            {/* Curved Clothesline Cable (Exact Quadratic Bezier matching clip positions) */}
            <svg
              viewBox="0 0 1200 155"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-[155px] w-full overflow-visible"
            >
              <path
                d="M 24 18 Q 600 278 1176 18"
                stroke="#142B45"
                strokeOpacity="0.12"
                strokeWidth="7"
                fill="none"
              />
              <path
                d="M 24 16 Q 600 276 1176 16"
                stroke="#142B45"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            {clotheslineItems.map((item, idx) => {
              const tParam = 0.075 + (idx / (clotheslineItems.length - 1)) * 0.85;
              const leftPct = ((24 + 1152 * tParam) / 1200) * 100;
              const wireYPx = 16 + 520 * tParam * (1 - tParam);
              const swingDeg = idx % 2 === 0 ? 1.5 : -1.4;

              return (
                <div
                  key={item.slug}
                  style={{
                    left: `${leftPct}%`,
                    top: `${wireYPx - 7}px`,
                  }}
                  className="absolute z-20 -translate-x-1/2"
                >
                  <motion.a
                    href={`/products/${item.slug}`}
                    onClick={(e) => handleNavigate(e, `/products/${item.slug}`)}
                    style={{ transformOrigin: "50% 6px" }}
                    animate={{ rotate: [swingDeg, -swingDeg, swingDeg] }}
                    transition={{
                      duration: 4.8 + (idx % 3) * 0.55,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.32,
                    }}
                    whileHover={{ rotate: 0, y: -4, scale: 1.04 }}
                    className="group block w-[144px] xl:w-[158px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B20]"
                  >
                    <HangingClip />
                    <div className="-mt-1.5 overflow-hidden rounded-xl border border-[#142B45]/12 bg-white p-2 shadow-md transition-all duration-200 group-hover:border-[#F47B20] group-hover:shadow-lg">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F5F1E8]">
                        <SafeImage
                          src={item.image}
                          alt={item.title}
                          priority
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <h3 className="mt-2 line-clamp-2 text-center font-display text-xs font-bold leading-snug text-[#142B45] transition-colors group-hover:text-[#F47B20] xl:text-[13px]">
                        {item.title}
                      </h3>
                    </div>
                  </motion.a>
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-center text-xs font-medium text-ink-muted">
            {t.home.productsArcNote}
          </p>
        </div>

        {/* Tablet Semi-Circular Clothesline Display (5 Hanging Products) */}
        <div className="relative mt-8 hidden sm:block lg:hidden">
          <div className="relative h-[320px] w-full">
            <svg
              viewBox="0 0 1200 130"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-[130px] w-full overflow-visible"
            >
              <path
                d="M 24 14 Q 600 216 1176 14"
                stroke="#142B45"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            {tabletClotheslineItems.map((item, idx) => {
              const tParam =
                0.10 + (idx / (tabletClotheslineItems.length - 1)) * 0.80;
              const leftPct = ((24 + 1152 * tParam) / 1200) * 100;
              const wireYPx = 14 + 404 * tParam * (1 - tParam);
              const swingDeg = idx % 2 === 0 ? 1.3 : -1.2;

              return (
                <div
                  key={item.slug}
                  style={{
                    left: `${leftPct}%`,
                    top: `${wireYPx - 7}px`,
                  }}
                  className="absolute z-20 -translate-x-1/2"
                >
                  <motion.a
                    href={`/products/${item.slug}`}
                    onClick={(e) => handleNavigate(e, `/products/${item.slug}`)}
                    style={{ transformOrigin: "50% 6px" }}
                    animate={{ rotate: [swingDeg, -swingDeg, swingDeg] }}
                    transition={{
                      duration: 4.8 + idx * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    whileHover={{ rotate: 0, y: -4, scale: 1.03 }}
                    className="group block w-[118px] md:w-[144px]"
                  >
                    <HangingClip />
                    <div className="-mt-1.5 overflow-hidden rounded-xl border border-[#142B45]/12 bg-white p-1.5 shadow-md transition-colors group-hover:border-[#F47B20]">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F5F1E8]">
                        <SafeImage
                          src={item.image}
                          alt={item.title}
                          priority
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <h3 className="mt-1.5 line-clamp-2 text-center font-display text-xs font-bold leading-snug text-[#142B45] group-hover:text-[#F47B20]">
                        {item.title}
                      </h3>
                    </div>
                  </motion.a>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Clothesline Curved Grid Display (2 Columns with Hanging Clips) */}
        <div className="mt-8 sm:hidden">
          <div className="relative pt-4">
            <svg
              viewBox="0 0 400 32"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-8 w-full"
            >
              <path
                d="M 8 6 Q 200 32 392 6"
                stroke="#142B45"
                strokeWidth="2.5"
                fill="none"
              />
            </svg>
            <div className="grid grid-cols-2 gap-3.5 pt-2">
              {mobileClotheslineItems.map((item, idx) => (
                <motion.a
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  onClick={(e) => handleNavigate(e, `/products/${item.slug}`)}
                  style={{ transformOrigin: "50% 6px" }}
                  animate={{
                    rotate: [idx % 2 === 0 ? 0.9 : -0.9, idx % 2 === 0 ? -0.9 : 0.9, idx % 2 === 0 ? 0.9 : -0.9],
                  }}
                  transition={{
                    duration: 5 + idx * 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="group block"
                >
                  <HangingClip />
                  <div className="-mt-1.5 overflow-hidden rounded-xl border border-[#142B45]/12 bg-white p-2 shadow-sm">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F5F1E8]">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <h3 className="mt-2 line-clamp-2 text-center font-display text-xs font-bold leading-snug text-[#142B45]">
                      {item.title}
                    </h3>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Continuous Horizontal Auto-Scrolling Row Directly Below Semi-Circle */}
      <div className="mt-10 border-t border-[#142B45]/10 pt-8 sm:mt-12 sm:pt-10">
        <div className="mx-auto mb-5 flex max-w-7xl flex-col justify-between gap-3 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h3 className="font-display text-base font-bold text-[#142B45] sm:text-lg">
              {t.home.productsMarqueeTitle}
            </h3>
            <p className="mt-0.5 text-xs text-ink-muted">
              {t.home.productsMarqueeHint}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollMarquee(-310)}
              aria-label={t.hero.previousSlide}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#142B45]/15 bg-white text-[#142B45] transition-colors hover:border-[#F47B20] hover:bg-[#F47B20] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B20]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollMarquee(310)}
              aria-label={t.hero.nextSlide}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#142B45]/15 bg-white text-[#142B45] transition-colors hover:border-[#F47B20] hover:bg-[#F47B20] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B20]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="products-marquee-wrapper w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="products-marquee-track">
            <div className="flex shrink-0 items-stretch gap-5 pr-5">
              {marqueeItems.map((item) => renderMarqueeCard(item, "primary"))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-stretch gap-5 pr-5"
            >
              {marqueeItems.map((item) =>
                renderMarqueeCard(item, "dup", true)
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
