import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
} from "lucide-react";
import SafeImage from "../components/SafeImage";
import ProductCard from "../components/ProductCard";
import NotFoundPage from "./NotFoundPage";
import { useSite } from "../context/SiteContext";
import {
  getCategoryLabel,
  getProductBySlug,
  PRODUCTS,
} from "../../shivam-fabricatin/frontend/src/data/products.js";
import { BUSINESS_INFO, getProductWhatsAppUrl } from "../lib/business";

export default function ProductDetailPage({ slug }: { slug: string }) {
  const { lang, t, navigate } = useSite();
  const product = getProductBySlug(slug);

  if (!product) {
    return <NotFoundPage />;
  }

  const name = product.name[lang] || product.name.en;
  const description = product.description[lang] || product.description.en;
  const categoryLabel = getCategoryLabel(product.categoryId, lang);
  const categoryEn = getCategoryLabel(product.categoryId, "en");
  const specs = product.specs[lang] || product.specs.en;
  const applications = product.applications[lang] || product.applications.en;

  const currentIndex = PRODUCTS.findIndex((item) => item.slug === product.slug);
  const rotatedProducts =
    currentIndex >= 0
      ? [
          ...PRODUCTS.slice(currentIndex + 1),
          ...PRODUCTS.slice(0, currentIndex),
        ]
      : PRODUCTS;
  const relatedProducts = rotatedProducts
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  return (
    <div>
      <section className="bg-navy py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <a
            href="/products"
            onClick={(e) => {
              e.preventDefault();
              navigate("/products");
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-orange"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.productsPage.backToProducts}</span>
          </a>
          <p className="mt-4 text-sm font-semibold text-orange">
            {categoryLabel}
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {name}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200">
            {description}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="relative min-h-72 overflow-hidden rounded-xl border border-border-subtle bg-surface-light lg:col-span-6">
              <SafeImage
                src={product.image}
                alt={`${name} - ${categoryLabel}`}
                priority
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <h2 className="text-2xl font-bold text-navy">
                {t.productsPage.specsHeading}
              </h2>
              <ul className="mt-4 space-y-3">
                {specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                      aria-hidden="true"
                    />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 text-lg font-bold text-navy">
                {t.productsPage.applicationsHeading}
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                {applications.join(" · ")}
              </p>

              <p className="mt-5 rounded-lg border border-border-subtle bg-surface-light p-4 text-xs leading-relaxed text-ink-muted">
                {t.productsPage.customNote}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={getProductWhatsAppUrl(product.name.en, categoryEn)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-hover whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.productsPage.whatsappEnquiry}</span>
                </a>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-navy bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{t.home.ctaCall}</span>
                </a>

                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/contact");
                  }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light whitespace-nowrap"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-light py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy">
            {t.productsPage.relatedHeading}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.slug} product={rel} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
