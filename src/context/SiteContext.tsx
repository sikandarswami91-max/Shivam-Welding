import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { TRANSLATIONS } from "../../shivam-fabricatin/frontend/src/data/translations.js";

export type Lang = "en" | "gu";

interface SiteContextValue {
  lang: Lang;
  t: (typeof TRANSLATIONS)["en"];
  toggleLanguage: () => void;
  pathname: string;
  search: string;
  navigate: (to: string) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

const LANG_STORAGE_KEY = "shivam_fabricatin_lang";

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [locationState, setLocationState] = useState(() => ({
    pathname: window.location.pathname || "/",
    search: window.location.search || "",
  }));

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "en" || saved === "gu") {
        setLang(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: window.location.pathname || "/",
        search: window.location.search || "",
      });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === "en" ? "gu" : "en";
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, next);
        document.documentElement.lang = next;
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    window.history.pushState({}, "", `${url.pathname}${url.search}`);
    setLocationState({
      pathname: url.pathname || "/",
      search: url.search || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <SiteContext.Provider
      value={{
        lang,
        t: TRANSLATIONS[lang],
        toggleLanguage,
        pathname: locationState.pathname,
        search: locationState.search,
        navigate,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used inside SiteProvider");
  }
  return ctx;
}
