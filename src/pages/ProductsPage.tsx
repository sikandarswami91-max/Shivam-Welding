import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { useSite } from "../context/SiteContext";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
} from "../../shivam-fabricatin/frontend/src/data/products.js";
import { BUSINESS_INFO } from "../lib/business";

export default function ProductsPage() {
  const { lang, t } = useSite();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProducts =
    selectedCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.categoryId === selectedCategory);

  return (
    <div>
      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-orange">
            {BUSINESS_INFO.name} · {BUSINESS_INFO.location}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {t.productsPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {t.productsPage.subtitle}
          </p>
        </div>
      </section>

      <section className="bg-surface-light py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Product category filter"
            className="mb-8 flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`min-h-10 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-navy text-white"
                  : "border border-border-subtle bg-white text-ink hover:bg-white/70"
              }`}
            >
              {t.productsPage.allCategories}
            </button>

            {PRODUCT_CATEGORIES.map((category) => {
              const label = category.label[lang] || category.label.en;
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`min-h-10 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? "bg-navy text-white"
                      : "border border-border-subtle bg-white text-ink hover:bg-white/70"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-border-subtle bg-white p-10 text-center text-sm text-ink-muted">
              {t.productsPage.noResults}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
