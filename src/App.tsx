import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { SiteProvider, useSite } from "./context/SiteContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import GalleryPage from "./pages/GalleryPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";
import { getServiceBySlug } from "../shivam-fabricatin/frontend/src/data/services.js";
import { getProductBySlug } from "../shivam-fabricatin/frontend/src/data/products.js";

function AppShell() {
  const { pathname, search } = useSite();

  useEffect(() => {
    let title =
      "SHIVAM FABRICATIN | Welding & Metal Fabrication in Gujarat, India";

    if (pathname === "/about") {
      title = "About Us | SHIVAM FABRICATIN";
    } else if (pathname === "/services") {
      title = "Welding & Fabrication Services | SHIVAM FABRICATIN";
    } else if (pathname.startsWith("/services/")) {
      const slug = pathname.replace("/services/", "").replace(/\/$/, "");
      const svc = getServiceBySlug(slug);
      title = svc
        ? `${svc.title.en} | SHIVAM FABRICATIN`
        : "Service Not Found | SHIVAM FABRICATIN";
    } else if (pathname === "/products") {
      title = "Fabrication Products Catalog | SHIVAM FABRICATIN";
    } else if (pathname.startsWith("/products/")) {
      const slug = pathname.replace("/products/", "").replace(/\/$/, "");
      const prod = getProductBySlug(slug);
      title = prod
        ? `${prod.name.en} | SHIVAM FABRICATIN`
        : "Product Not Found | SHIVAM FABRICATIN";
    } else if (pathname === "/gallery") {
      title = "Work Gallery | SHIVAM FABRICATIN";
    } else if (pathname === "/contact") {
      title = "Contact Us | SHIVAM FABRICATIN";
    }

    document.title = title;
  }, [pathname]);

  const renderPage = () => {
    if (pathname === "/" || pathname === "") {
      return <HomePage />;
    }
    if (pathname === "/about") {
      return <AboutPage />;
    }
    if (pathname === "/services") {
      return <ServicesPage />;
    }
    if (pathname.startsWith("/services/")) {
      const slug = pathname.replace("/services/", "").replace(/\/$/, "");
      return <ServiceDetailPage slug={slug} />;
    }
    if (pathname === "/products") {
      return <ProductsPage />;
    }
    if (pathname.startsWith("/products/")) {
      const slug = pathname.replace("/products/", "").replace(/\/$/, "");
      return <ProductDetailPage slug={slug} />;
    }
    if (pathname === "/gallery") {
      return <GalleryPage />;
    }
    if (pathname === "/contact") {
      const params = new URLSearchParams(search);
      const defaultService = params.get("service") || "";
      return <ContactPage defaultService={defaultService} />;
    }
    return <NotFoundPage />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink antialiased">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <MotionConfig reducedMotion="user">
        <AppShell />
      </MotionConfig>
    </SiteProvider>
  );
}
