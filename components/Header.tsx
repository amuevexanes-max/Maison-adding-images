"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useSupabase, useLanguage } from "../app/providers";
import { User, Session, AuthChangeEvent } from "@supabase/supabase-js";
import { useTranslation } from "react-i18next";
import i18n from "../app/i18n"; // 👈 ensure this import exists

export default function Header() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const { t } = useTranslation();

  const supabase = useSupabase();

  const [user, setUser] = useState<User | null>(null);
  const [currency, setCurrency] = useState("USD$");
  const [location, setLocation] = useState("...");
  const [langOpen, setLangOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [myOpen, setMyOpen] = useState(false);

  // --- Fetch current user from Supabase
  useEffect(() => {
    async function fetchUser() {
      const { data }: { data: { user: User | null } } = await supabase.auth.getUser();
      setUser(data.user);
    }

    fetchUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event: AuthChangeEvent, session: Session | null) => {
        setUser(session?.user ?? null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, [supabase]);

  // --- Fetch location
  useEffect(() => {
    async function fetchLocation() {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();
        setLocation(data.country_code || "N/A");
      } catch {
        setLocation("N/A");
      }
    }
    fetchLocation();
  }, []);

  const pathname = usePathname();

  // --- Language selector
  const handleLanguageSelect = (code: string) => {
    setLanguage(code);
    i18n.changeLanguage(code.toLowerCase());
    setLangOpen(false);
  };

  // --- Currency selector
  const handleCurrencySelect = (code: string) => {
    setCurrency(code);
    setCurrencyOpen(false);
  };

  const goToCart = () => router.push("/cart");

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    router.refresh();
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 h-16 flex justify-between items-center px-6 border-b border-gray-300 bg-white/90 backdrop-blur-md text-sm font-medium">
      {/* LEFT SIDE */}
      <div className="flex items-center space-x-6">
        <Link
          href="/shop"
          className="font-bold text-xl tracking-wide hover:opacity-80 transition"
        >
          MAISON
        </Link>

        {/* LANGUAGE SELECTOR */}
        <div className="relative">
          <button onClick={() => setLangOpen(!langOpen)}>{language}</button>
          {langOpen && (
            <div className="absolute mt-2 w-35 bg-white border rounded shadow z-10">
              {[
                { label: "English — EN", code: "EN" },
                { label: "Swahili — SW", code: "SW" },
                { label: "Español — ES", code: "ES" },
                { label: "Deutsch — DE", code: "DE" },
              ].map(({ label, code }) => (
                <button
                  key={code}
                  onClick={() => handleLanguageSelect(code)}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* CURRENCY SELECTOR */}
        <div className="relative">
          <button onClick={() => setCurrencyOpen(!currencyOpen)}>{currency}</button>
          {currencyOpen && (
            <div className="absolute mt-2 bg-white border rounded shadow z-10">
              {["USD$", "KES", "EUR€", "GBP£"].map((cur) => (
                <button
                  key={cur}
                  onClick={() => handleCurrencySelect(cur)}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                >
                  {cur}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center space-x-6">
        <span className="text-gray-600">{location}</span>
        <button onClick={goToCart}>{t("cart")}</button>

        {/* MY MENU */}
        {user && (
          <div className="relative">
            <button onClick={() => setMyOpen(!myOpen)}>{t("My")}</button>
            {myOpen && (
              <div className="absolute right-0 mt-2 bg-white border rounded shadow z-10">
                <button
                  onClick={() => router.push("/account")}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                >
                  {t("myAccount")}
                </button>
                <button
                  onClick={() => router.push("/orders")}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                >
                  {t("orderHistory")}
                </button>
                <button
                  onClick={() => router.push("/shipping")}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                >
                  {t("shippingAddresses")}
                </button>
              </div>
            )}
          </div>
        )}

        {/* LOGIN / LOGOUT */}
        <div className="relative group">
          <button className="cursor-pointer hover:opacity-80 transition">
            {user ? t("logout") : t("login")}
          </button>

          <div className="absolute right-0 mt-2 hidden group-hover:block bg-white text-black shadow-lg rounded-md w-40 z-50">
            {user ? (
              <button
                onClick={async () => {
                  await handleLogout();
                  router.refresh();
                }}
                className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
              >
                {t("logout")}
              </button>
            ) : (
              <>
                <button
                  onClick={() =>
                    router.push(`/login?from=${encodeURIComponent(pathname || "/")}`)
                  }
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                >
                  {t("login")}
                </button>
                <button
                  onClick={() =>
                    router.push(`/signup?from=${encodeURIComponent(pathname || "/")}`)
                  }
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                >
                  {t("signup")}
                </button>
              </>
            )}
          </div>
        </div>

        {/* HELP */}
        <button onClick={() => router.push("/help")}>{t("help")}</button>
      </div>
    </header>
  );
}
