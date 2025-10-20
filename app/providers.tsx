"use client";

import { SessionProvider } from "next-auth/react";
import { CartProvider } from "./context/CartContext";
import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "./lib/supabaseClient";
import i18n from "./i18n"; // your i18n setup file
import { I18nextProvider } from "react-i18next";

// --------------- SUPABASE CONTEXT ---------------
const SupabaseContext = createContext(supabase);

export function useSupabase() {
  const client = useContext(SupabaseContext);
  if (!client) throw new Error("useSupabase must be used within SupabaseProvider");
  return client;
}

// --------------- LANGUAGE CONTEXT ---------------
const LanguageContext = createContext<{
  language: string;
  setLanguage: (lang: string) => void;
} | null>(null);

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

// --------------- COMBINED PROVIDERS ---------------
export function Providers({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState("en");

  // When language changes, tell i18next
  useEffect(() => {
    i18n.changeLanguage(language);
    localStorage.setItem("language", language);
  }, [language]);

  // Restore language on reload
  useEffect(() => {
    const storedLang = localStorage.getItem("language");
    if (storedLang) setLanguage(storedLang);
  }, []);

  return (
    <SessionProvider>
      <CartProvider>
        <SupabaseContext.Provider value={supabase}>
          <LanguageContext.Provider value={{ language, setLanguage }}>
            <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
          </LanguageContext.Provider>
        </SupabaseContext.Provider>
      </CartProvider>
    </SessionProvider>
  );
}
