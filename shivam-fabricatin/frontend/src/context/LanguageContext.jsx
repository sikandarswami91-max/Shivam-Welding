"use client";

import { createContext, useCallback, useEffect, useState } from "react";
import { TRANSLATIONS } from "@/data/translations";

export const LanguageContext = createContext({
  lang: "en",
  t: TRANSLATIONS.en,
  toggleLanguage: () => {},
  setLanguage: () => {},
});

const STORAGE_KEY = "shivam_fabricatin_lang";

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "gu") {
        setLang(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const setLanguage = useCallback((nextLang) => {
    const normalized = nextLang === "gu" ? "gu" : "en";
    setLang(normalized);
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
      document.documentElement.lang = normalized;
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(lang === "en" ? "gu" : "en");
  }, [lang, setLanguage]);

  const value = {
    lang,
    t: TRANSLATIONS[lang] || TRANSLATIONS.en,
    toggleLanguage,
    setLanguage,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
