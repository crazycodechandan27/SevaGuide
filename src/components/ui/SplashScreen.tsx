"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

const SPLASH_SESSION_KEY = "sevaguide-splash-seen";
const BRAND_LETTERS = [
  { char: "S", accent: false },
  { char: "e", accent: false },
  { char: "v", accent: false },
  { char: "a", accent: false },
  { char: "G", accent: true },
  { char: "u", accent: true },
  { char: "i", accent: true },
  { char: "d", accent: true },
  { char: "e", accent: true },
];

type SplashPhase = "idle" | "playing" | "exiting" | "done";

/**
 * Full-screen cinematic launch animation shown once per fresh browser session.
 * Skips immediately on internal navigations, locale toggles, and prefers-reduced-motion.
 */
export function SplashScreen() {
  const tCommon = useTranslations("common");
  const [phase, setPhase] = useState<SplashPhase>("idle");

  useLayoutEffect(() => {
    try {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const alreadySeen =
        window.sessionStorage.getItem(SPLASH_SESSION_KEY) === "1";

      if (alreadySeen || reducedMotion) {
        window.sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
        document.documentElement.classList.remove("splash-pending");
        setPhase("done");
        return;
      }

      window.sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
      setPhase("playing");
    } catch {
      document.documentElement.classList.remove("splash-pending");
      setPhase("done");
    }
  }, []);

  useEffect(() => {
    if (phase !== "playing") return;

    // Remove the pre-paint curtain only after the live splash DOM has painted
    const rafId = window.requestAnimationFrame(() => {
      document.documentElement.classList.remove("splash-pending");
    });

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, 1720);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 2280);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPhase("exiting");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "exiting") return;
    const cleanupTimer = window.setTimeout(() => {
      setPhase("done");
    }, 560);
    return () => window.clearTimeout(cleanupTimer);
  }, [phase]);

  if (phase === "idle" || phase === "done") {
    return null;
  }

  const isExiting = phase === "exiting";

  return (
    <div
      onClick={() => {
        if (phase === "playing") setPhase("exiting");
      }}
      role="status"
      aria-live="polite"
      aria-label={tCommon("appName")}
      className={cn(
        "fixed inset-0 z-[120] print:hidden flex flex-col items-center justify-center bg-[#0b192c] px-6 select-none overflow-hidden transition-[opacity] duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      )}
    >
      {/* Subtle architectural grid texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Ambient radial teal glow behind centerpiece */}
      <div
        aria-hidden="true"
        className="splash-aura pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(20,184,166,0.22) 0%, rgba(15,118,110,0.08) 45%, rgba(11,25,44,0) 72%)",
        }}
      />

      {/* Centerpiece Logo + Letter-by-Letter Reveal */}
      <div
        className={cn(
          "relative flex flex-col items-center text-center transition-transform duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          isExiting ? "scale-[1.03]" : "scale-100"
        )}
      >
        {/* Emblem Container with Halo Ring & Light Sweep */}
        <div className="relative flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32">
          {/* Outer refined geometric ring */}
          <span
            aria-hidden="true"
            className="splash-ring absolute inset-0 rounded-[1.85rem] border border-teal-400/40"
          />

          {/* Actual SevaGuide logo tile with light sweep clipped cleanly */}
          <div className="splash-logo relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden shadow-2xl shadow-teal-950/80 ring-1 ring-teal-400/45 bg-[#0b192c]">
            <Image
              src="/logo.png"
              alt="SevaGuide logo"
              width={112}
              height={112}
              priority
              className="w-full h-full object-contain"
            />
            {/* Signature diagonal teal light sweep */}
            <span
              aria-hidden="true"
              className="splash-sweep pointer-events-none absolute -inset-y-8 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-teal-300/35 to-transparent blur-[2px]"
            />
          </div>
        </div>

        {/* Letter-by-letter SevaGuide reveal */}
        <h1
          aria-label="SevaGuide"
          className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight flex items-baseline justify-center"
        >
          {BRAND_LETTERS.map((item, idx) => (
            <span
              key={`${item.char}-${idx}`}
              style={{ animationDelay: `${460 + idx * 45}ms` }}
              className={cn(
                "splash-char inline-block",
                item.accent ? "text-[#14b8a6]" : "text-white"
              )}
            >
              {item.char}
            </span>
          ))}
        </h1>

        {/* Hairline teal divider */}
        <div
          aria-hidden="true"
          className="splash-divider mt-3 h-[2px] w-20 rounded-full bg-gradient-to-r from-transparent via-[#14b8a6] to-transparent"
        />

        {/* Quiet tagline */}
        <p className="splash-tagline mt-3 text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-slate-300/90 max-w-xs sm:max-w-md">
          {tCommon("tagline")}
        </p>
      </div>
    </div>
  );
}
