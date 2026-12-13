import { SERVICES } from "@/data/services";
import { PRODUCTS } from "@/data/products";
import { BUSINESS_INFO } from "@/lib/constants";

export default function sitemap() {
  const baseUrl = BUSINESS_INFO.siteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/products",
    "/gallery",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const productRoutes = PRODUCTS.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...productRoutes];
}
