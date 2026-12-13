import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/sections/ProductDetailClient";
import { getCategoryLabel, getProductBySlug, PRODUCTS } from "@/data/products";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  const category = getCategoryLabel(product.categoryId, "en");

  return {
    title: `${product.name.en} — ${category}`,
    description: product.description.en,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name.en} | SHIVAM FABRICATIN`,
      description: product.description.en,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
