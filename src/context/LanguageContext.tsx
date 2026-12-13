"use client";

import { useRouter } from "next/navigation";
import { createContext,ReactNode,useCallback,useContext,useState } from "react";
import { LANG_COOKIE,type Lang } from "@/lib/language";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Pick the English or Norwegian version of a text. */
  tr: <T,>(en: T, no: T) => T;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  tr: (en) => en,
});

export function LanguageProvider({ initialLang, children }: { initialLang: Lang; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const router = useRouter();

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = next === "no" ? "nb" : "en";
    router.refresh(); // re-render server components (e.g. the about page) in the new language
  }, [router]);

  const tr = useCallback(<T,>(en: T, no: T) => (lang === "no" ? no : en), [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, tr }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
