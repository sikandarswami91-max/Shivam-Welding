import { BUSINESS_INFO } from "@/lib/constants";

export default function robots() {
  const baseUrl = BUSINESS_INFO.siteUrl.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
