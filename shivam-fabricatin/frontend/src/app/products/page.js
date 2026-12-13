import ProductsClient from "@/components/sections/ProductsClient";

export const metadata = {
  title: "Fabrication Products Catalog",
  description:
    "Browse custom-fabricated main gates, designer gates, sliding gates, iron doors, steel doors, railings, window grills, safety grills, metal roofing sheets, tin shed structures, and steel roof frames in Gujarat.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return <ProductsClient />;
}
