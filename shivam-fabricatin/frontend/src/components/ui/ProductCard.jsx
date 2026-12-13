"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import { useLanguage } from "@/hooks/useLanguage";
import { getCategoryLabel } from "@/data/products";
import { getProductWhatsAppUrl } from "@/lib/constants";

export default function ProductCard({ product }) {
  const { lang, t } = useLanguage();
  const name = product.name[lang] || product.name.en;
  const description = product.description[lang] || product.description.en;
  const categoryLabel = getCategoryLabel(product.categoryId, lang);
  const categoryEn = getCategoryLabel(product.categoryId, "en");

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-xs transition-shadow hover:shadow-md"
    >
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-surface-light"
      >
        <SafeImage
          src={product.image}
          alt={`${name} - ${categoryLabel}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold text-orange">{categoryLabel}</p>
        <h3 className="mt-1.5 text-lg font-bold tracking-tight text-navy">
          <Link
            href={`/products/${product.slug}`}
            className="transition-colors hover:text-orange"
          >
            {name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
          {description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-border-subtle pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-light whitespace-nowrap"
          >
            <span>{t.productsPage.viewDetails}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <a
            href={getProductWhatsAppUrl(product.name.en, categoryEn)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-orange px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-hover whitespace-nowrap"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.productsPage.whatsappEnquiry}</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
