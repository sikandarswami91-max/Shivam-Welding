import {
  DM_Sans,
  Noto_Sans_Gujarati,
  Plus_Jakarta_Sans,
} from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import { BUSINESS_INFO } from "@/lib/constants";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const notoSansGujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-gujarati",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(BUSINESS_INFO.siteUrl),
  title: {
    default: "SHIVAM FABRICATIN | Welding & Metal Fabrication in Gujarat, India",
    template: "%s | SHIVAM FABRICATIN",
  },
  description:
    "SHIVAM FABRICATIN in Gujarat, India provides welding work, main gates, sliding gates, iron & steel doors, balcony & staircase railings, safety grills, metal roofing sheets, vehicle metal repair, and industrial steel fabrication.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "SHIVAM FABRICATIN | Welding & Metal Fabrication in Gujarat, India",
    description:
      "Reliable welding, iron work, metal roofing sheds, vehicle metal body repair, gates, doors, railings, and safety grills in Gujarat, India.",
    type: "website",
    locale: "en_IN",
    siteName: "SHIVAM FABRICATIN",
    url: BUSINESS_INFO.siteUrl,
    images: [
      {
        url: "/images/logo/shivam-fabricatin-logo.webp",
        width: 1024,
        height: 1024,
        alt: "SHIVAM FABRICATIN Official Brand Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SHIVAM FABRICATIN | Welding & Metal Fabrication in Gujarat, India",
    description:
      "Custom gates, iron doors, railings, safety grills, metal roofing sheets, and vehicle metal repair in Gujarat, India.",
    images: ["/images/logo/shivam-fabricatin-logo.webp"],
  },
};

export default function RootLayout({ children }) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS_INFO.name,
    description:
      "Welding, iron work, metal roofing sheets, vehicle metal body repair, steel fabrication, and custom metal fabrication in Gujarat, India.",
    telephone: "+917388830745",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    url: BUSINESS_INFO.siteUrl,
  };

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${notoSansGujarati.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <LanguageProvider>
          <MotionProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingWhatsApp />
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
