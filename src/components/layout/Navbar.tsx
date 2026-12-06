"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X, Globe, ChevronDown, Check, Sun, Moon, Sparkles } from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/auth/AuthContext";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const tCommon = useTranslations("common");
  const tNav = useTranslations("nav");
  const locale = useLocale() as "en" | "kn";
  const { status } = useAuth();

  const router = useRouter();
  const pathname = usePathname();

  // Restore saved text size & theme preferences
  useEffect(() => {
    const savedText = window.localStorage.getItem("sevaguide-large-text") === "1";
    if (savedText) {
      setLargeText(true);
      document.documentElement.classList.add("large-text");
    }
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      window.localStorage.setItem("sevaguide-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      window.localStorage.setItem("sevaguide-theme", "light");
    }
  };

  const toggleLargeText = () => {
    const next = !largeText;
    setLargeText(next);
    if (next) {
      document.documentElement.classList.add("large-text");
      window.localStorage.setItem("sevaguide-large-text", "1");
    } else {
      document.documentElement.classList.remove("large-text");
      window.localStorage.setItem("sevaguide-large-text", "0");
    }
  };

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setLangDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const switchLanguage = (newLocale: "en" | "kn") => {
    if (newLocale === locale) {
      setLangDropdownOpen(false);
      return;
    }
    const search = typeof window !== "undefined" ? window.location.search : "";
    const target = `${pathname}${search}`;
    router.replace(target, { locale: newLocale });
    setLangDropdownOpen(false);
    setMobileOpen(false);
  };

  const navLinks = [
    { label: tNav("services"), href: "/services", isForYou: false },
    ...(status === "user"
      ? [{ label: tNav("forYou"), href: "/for-you", isForYou: true }]
      : []),
    { label: tNav("about"), href: "/about", isForYou: false },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#0b192c]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 transition-colors">
      <nav className="container-main flex items-center justify-between h-16">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          aria-label={`${tCommon("appName")} Home`}
        >
          <Image
            src="/logo.png"
            alt={`${tCommon("appName")} logo`}
            width={38}
            height={38}
            priority
            className="w-9 h-9 rounded-xl shadow-sm ring-1 ring-slate-200 dark:ring-teal-500/35 shrink-0"
          />
          <span className="font-bold text-slate-950 dark:text-white text-lg leading-none tracking-tight">
            Seva<span className="text-teal-700 dark:text-teal-300">Guide</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border text-sm transition-all cursor-pointer",
                  isActive
                    ? "border-teal-700 dark:border-teal-400 bg-teal-50 dark:bg-teal-950/70 text-teal-800 dark:text-teal-200 font-semibold shadow-xs"
                    : link.isForYou
                      ? "border-teal-500/70 dark:border-teal-500/70 bg-teal-50/40 dark:bg-teal-950/30 text-teal-800 dark:text-teal-200 font-semibold hover:border-teal-600 dark:hover:border-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/60"
                      : "border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0f1d32] text-slate-800 dark:text-slate-200 font-medium hover:border-teal-600 dark:hover:border-teal-400 hover:bg-teal-50/70 dark:hover:bg-teal-950/50 hover:text-teal-800 dark:hover:text-teal-200"
                )}
              >
                {link.isForYou && <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />}
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right Actions (Desktop) */}
        <div className="hidden md:flex items-center gap-2">
          {/* Dark / Light Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? tCommon("switchToLight") : tCommon("switchToDark")}
            title={isDark ? tCommon("switchToLight") : tCommon("switchToDark")}
            className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0f1d32] text-slate-800 dark:text-amber-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Elder-friendly Text Size Toggle */}
          <button
            type="button"
            onClick={toggleLargeText}
            aria-pressed={largeText}
            aria-label={largeText ? tCommon("normalText") : tCommon("largerText")}
            title={largeText ? tCommon("normalText") : tCommon("largerText")}
            className={cn(
              "text-xs font-bold px-2.5 py-1.5 rounded-lg border transition-all",
              largeText
                ? "bg-[#0b192c] dark:bg-teal-600 text-white border-[#0b192c] dark:border-teal-600"
                : "bg-white dark:bg-[#0f1d32] text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
            )}
          >
            {largeText ? "A+" : "A / A+"}
          </button>

          {/* Language Selector Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className={cn(
                "flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-lg border transition-all",
                langDropdownOpen
                  ? "bg-slate-100 dark:bg-slate-800 border-slate-400 dark:border-slate-600 text-slate-950 dark:text-white"
                  : "bg-white dark:bg-[#0f1d32] border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-950"
              )}
              aria-label={tCommon("switchLanguage")}
              aria-expanded={langDropdownOpen}
              aria-haspopup="listbox"
            >
              <Globe className="w-4 h-4 text-teal-700 dark:text-teal-300" />
              <span>{locale === "en" ? "English" : "ಕನ್ನಡ"}</span>
              <ChevronDown
                className={cn(
                  "w-3.5 h-3.5 text-slate-600 dark:text-slate-300 transition-transform duration-200",
                  langDropdownOpen && "rotate-180"
                )}
              />
            </button>

            {langDropdownOpen && (
              <div
                className="absolute right-0 mt-1.5 w-40 bg-white dark:bg-[#0f1d32] rounded-xl shadow-lg border border-slate-300 dark:border-slate-700 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100"
                role="listbox"
                aria-label={tCommon("language")}
              >
                <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 mb-1">
                  {tCommon("language")}
                </div>
                <button
                  onClick={() => switchLanguage("en")}
                  role="option"
                  aria-selected={locale === "en"}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 text-sm text-left transition-colors",
                    locale === "en"
                      ? "bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 font-semibold"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  )}
                >
                  <span>English</span>
                  {locale === "en" && <Check className="w-4 h-4 text-teal-600 dark:text-teal-300" />}
                </button>
                <button
                  onClick={() => switchLanguage("kn")}
                  role="option"
                  aria-selected={locale === "kn"}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 text-sm text-left transition-colors",
                    locale === "kn"
                      ? "bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 font-semibold"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  )}
                >
                  <span className="font-kannada">ಕನ್ನಡ</span>
                  {locale === "kn" && <Check className="w-4 h-4 text-teal-600 dark:text-teal-300" />}
                </button>
              </div>
            )}
          </div>

          <Link href="/services" className="btn-primary text-sm">
            {tCommon("browseServices")}
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden btn-ghost p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? tNav("closeMenu") : tNav("menu")}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        className={cn(
          "md:hidden border-t border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-200 bg-white dark:bg-[#0b192c]",
          mobileOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="container-main py-4 flex flex-col gap-2">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 text-sm py-2 px-3 rounded-lg border transition-colors",
                  isActive
                    ? "border-teal-700 dark:border-teal-400 bg-teal-50 dark:bg-teal-950/70 text-teal-800 dark:text-teal-200 font-semibold"
                    : link.isForYou
                      ? "border-teal-500/70 dark:border-teal-500/70 bg-teal-50/40 dark:bg-teal-950/30 text-teal-800 dark:text-teal-200 font-semibold"
                      : "border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0f1d32] text-slate-800 dark:text-slate-200 font-medium hover:border-teal-600 dark:hover:border-teal-400 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-teal-50/60 dark:hover:bg-slate-800/70"
                )}
                onClick={() => setMobileOpen(false)}
              >
                {link.isForYou && <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />}
                {link.label}
              </Link>
            );
          })}

          {/* Mobile Language Selector */}
          <div className="pt-3 pb-2 border-t border-slate-200 dark:border-slate-800 mt-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 px-3 mb-2 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-teal-700 dark:text-teal-300" />
              {tCommon("language")}
            </p>
            <div className="grid grid-cols-2 gap-2 px-2">
              <button
                onClick={() => switchLanguage("en")}
                className={cn(
                  "flex items-center justify-center gap-1.5 text-sm py-2 px-3 rounded-lg border font-medium transition-colors",
                  locale === "en"
                    ? "bg-teal-700 border-teal-700 text-white shadow-sm"
                    : "bg-slate-50 dark:bg-[#0f1d32] border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                )}
              >
                <span>English</span>
                {locale === "en" && <Check className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => switchLanguage("kn")}
                className={cn(
                  "flex items-center justify-center gap-1.5 text-sm py-2 px-3 rounded-lg border font-medium transition-colors",
                  locale === "kn"
                    ? "bg-teal-700 border-teal-700 text-white shadow-sm"
                    : "bg-slate-50 dark:bg-[#0f1d32] border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                )}
              >
                <span>ಕನ್ನಡ</span>
                {locale === "kn" && <Check className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? tCommon("switchToLight") : tCommon("switchToDark")}
              className="flex items-center gap-1.5 text-xs font-bold px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0f1d32] text-slate-800 dark:text-amber-300"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {isDark ? tCommon("lightMode") : tCommon("darkMode")}
            </button>
            <button
              type="button"
              onClick={toggleLargeText}
              aria-pressed={largeText}
              className={cn(
                "text-xs font-bold px-3 py-2.5 rounded-lg border transition-colors whitespace-nowrap",
                largeText
                  ? "bg-[#0b192c] dark:bg-teal-600 border-[#0b192c] dark:border-teal-600 text-white"
                  : "bg-slate-50 dark:bg-[#0f1d32] border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200"
              )}
            >
              {largeText ? "A+" : "A / A+"}
            </button>
            <Link
              href="/services"
              className="btn-primary text-sm flex-1 justify-center"
              onClick={() => setMobileOpen(false)}
            >
              {tCommon("browseServices")}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
