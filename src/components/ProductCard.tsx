import { motion } from "motion/react";
import { ArrowRight, MessageCircle } from "lucide-react";
import SafeImage from "./SafeImage";
import { useSite } from "../context/SiteContext";
import { getProductWhatsAppUrl } from "../lib/business";
import {
  getCategoryLabel,
  type PRODUCTS,
} from "../../shivam-fabricatin/frontend/src/data/products.js";

type ProductItem = (typeof PRODUCTS)[number];

export default function ProductCard({ product }: { product: ProductItem }) {
  const { lang, t, navigate } = useSite();
  const name = product.name[lang] || product.name.en;
  const description = product.description[lang] || product.description.en;
  const categoryLabel = getCategoryLabel(product.categoryId, lang);
  const categoryEn = getCategoryLabel(product.categoryId, "en");

  const goDetail = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(`/products/${product.slug}`);
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-xs transition-shadow hover:shadow-md"
    >
      <a
        href={`/products/${product.slug}`}
        onClick={goDetail}
        className="relative aspect-[4/3] w-full overflow-hidden bg-surface-light block"
      >
        <SafeImage
          src={product.image}
          alt={`${name} - ${categoryLabel}`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </a>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold text-orange">{categoryLabel}</p>
        <h3 className="mt-1.5 text-lg font-bold tracking-tight text-navy">
          <a
            href={`/products/${product.slug}`}
            onClick={goDetail}
            className="transition-colors hover:text-orange"
          >
            {name}
          </a>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
          {description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-border-subtle pt-4">
          <a
            href={`/products/${product.slug}`}
            onClick={goDetail}
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-light whitespace-nowrap"
          >
            <span>{t.productsPage.viewDetails}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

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
