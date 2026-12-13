import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Globe, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useSite } from "../context/SiteContext";
import { BUSINESS_INFO, getWhatsAppUrl } from "../lib/business";

export default function Navbar() {
  const { lang, t, toggleLanguage, pathname, navigate } = useSite();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/products", label: t.nav.products },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/contact", label: t.nav.contact },
  ];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    navigate(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[84px] max-w-7xl items-center justify-between gap-4 px-4 sm:h-[96px] sm:px-6 lg:h-[104px] lg:px-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, "/")}
          aria-label={BUSINESS_INFO.name}
          className="flex items-center rounded-full bg-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
        >
          <img
            src="/images/logo/shivam-fabricatin-logo.webp"
            alt="SHIVAM FABRICATIN - Welding & Metal Fabrication, Gujarat"
            className="h-[68px] w-[68px] rounded-full object-contain shadow-xs sm:h-20 sm:w-20 lg:h-[88px] lg:w-[88px]"
          />
          <span className="sr-only">{BUSINESS_INFO.name}</span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 lg:flex"
        >
          {navItems.map((item) => {
            const active = isActiveLink(item.href);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange ${
                  active
                    ? "text-orange font-semibold"
                    : "text-ink hover:text-navy"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-orange"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={
              lang === "en" ? "Switch to Gujarati" : "Switch to English"
            }
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-light px-3 text-xs font-semibold text-navy transition-colors hover:border-navy/40 hover:bg-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            <Globe className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
            <span>{t.nav.switchLanguage}</span>
          </button>

          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-navy bg-white px-3.5 text-xs font-semibold text-navy transition-colors hover:bg-navy hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.callNow}</span>
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-orange px-3.5 text-xs font-semibold text-white transition-colors hover:bg-orange-hover whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.whatsapp}</span>
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={
              lang === "en" ? "Switch to Gujarati" : "Switch to English"
            }
            className="inline-flex h-10 items-center gap-1 rounded-lg border border-border-subtle bg-surface-light px-2.5 text-xs font-semibold text-navy whitespace-nowrap cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
            <span>{t.nav.switchLanguage}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-white text-navy transition-colors hover:bg-surface-light cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-border-subtle bg-white lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4"
            >
              {navItems.map((item) => {
                const active = isActiveLink(item.href);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-surface-light font-semibold text-orange"
                        : "text-ink hover:bg-surface-light hover:text-navy"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-border-subtle pt-4">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-navy bg-white px-4 py-2.5 text-sm font-semibold text-navy"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{t.nav.callNow}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-orange px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.nav.whatsapp}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
