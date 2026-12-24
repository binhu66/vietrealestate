"use client";
import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { LocaleContext } from "@/lib/locale";
import type { Locale } from "@/i18n";

export default function LocaleProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  const [locale, setLocaleState] = useState<Locale>(() => {
    // SSR: return default synchronously
    return isAdmin ? "en" : "vi";
  });

  const applyLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try { localStorage.setItem("vr_locale", l); } catch { /* Storage may be disabled. */ }
    document.documentElement.lang = l;
  }, []);

  useEffect(() => {
    function readLanguage() {
      const query = new URL(window.location.href).searchParams.get("lang");
      let stored: string | null = null;
      try { stored = localStorage.getItem("vr_locale"); } catch { /* Storage may be disabled. */ }
      const valid = (value: string | null): value is Locale => value === "vi" || value === "en" || value === "zh" || value === "ko";
      applyLocale(valid(query) ? query : valid(stored) ? stored : window.location.pathname.startsWith("/admin") ? "en" : "zh");
    }
    readLanguage();
    window.addEventListener("popstate", readLanguage);
    return () => window.removeEventListener("popstate", readLanguage);
  }, [pathname, applyLocale]);

  const setLocale = useCallback((l: Locale) => {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", l);
    window.history.replaceState(null, "", url.toString());
    applyLocale(l);
  }, [applyLocale]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}
