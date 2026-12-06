"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { User, LogOut, Sparkles, SlidersHorizontal, LogIn } from "lucide-react";
import { Link } from "@/i18n/routing";
import { useAuth } from "@/components/auth/AuthContext";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.trim().slice(0, 2).toUpperCase();
}

export function FloatingAccountBadge() {
  const { status, user, setProfileEditorOpen, logout } = useAuth();
  const t = useTranslations("auth");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  if (status !== "guest" && status !== "user") {
    return null;
  }

  const isUser = status === "user" && user;

  const summaryChips: string[] = [];
  if (isUser) {
    if (user.profile.age) summaryChips.push(`${t("ageLabel")}: ${user.profile.age}`);
    if (user.profile.gender) {
      const genderMap = {
        male: t("genderMale"),
        female: t("genderFemale"),
        other: t("genderOther"),
      };
      summaryChips.push(genderMap[user.profile.gender]);
    }
    if (user.profile.socialCategory) {
      summaryChips.push(user.profile.socialCategory.toUpperCase());
    }
  }

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 left-5 z-50 print:hidden"
    >
      {/* Floating Abstract Card */}
      {open && (
        <div className="absolute bottom-14 left-0 w-72 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0f1d32] shadow-2xl p-4 animate-in fade-in slide-in-from-bottom-2 duration-150">
          {isUser ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="w-10 h-10 rounded-full bg-[#0b192c] dark:bg-teal-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                  {getInitials(user.displayName)}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                    {t("badgeUserLabel")}
                  </p>
                  <p className="font-bold text-sm text-slate-950 dark:text-white truncate">
                    {user.displayName}
                  </p>
                </div>
              </div>

              {summaryChips.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {summaryChips.map((chip) => (
                    <span
                      key={chip}
                      className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <Link
                  href="/for-you"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200 border border-teal-200 dark:border-teal-800 hover:bg-teal-100 dark:hover:bg-teal-900/60 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{t("badgeForYouLink")}</span>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setProfileEditorOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-slate-50 dark:bg-[#091324] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                  <span>{t("badgeEditDetails")}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700">
                  <User className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-950 dark:text-white">
                    {t("badgeGuestLabel")}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t("badgeInactivityNote")}
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {t("badgeGuestSummary")}
              </p>

              <button
                type="button"
                onClick={async () => {
                  setOpen(false);
                  await logout();
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200 border border-teal-200 dark:border-teal-800 hover:bg-teal-100 dark:hover:bg-teal-900/60 transition-colors"
              >
                <LogIn className="w-3.5 h-3.5 shrink-0" />
                <span>{t("badgeSignInUpgrade")}</span>
              </button>
            </div>
          )}

          {/* Logout Button inside Abstract Card */}
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={async () => {
                setOpen(false);
                await logout();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span>{t("badgeLogout")}</span>
            </button>
          </div>
        </div>
      )}

      {/* Circular Trigger Button (bottom-left corner where N used to sit) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={isUser ? user.displayName : t("badgeGuestLabel")}
        aria-expanded={open}
        title={isUser ? user.displayName : t("badgeGuestLabel")}
        className={
          isUser
            ? "relative w-11 h-11 rounded-full bg-[#0b192c] dark:bg-teal-600 text-white border-2 border-teal-500 dark:border-teal-300 shadow-lg hover:scale-105 transition-transform flex items-center justify-center font-bold text-sm cursor-pointer"
            : "relative w-11 h-11 rounded-full bg-white dark:bg-[#0f1d32] text-slate-800 dark:text-slate-100 border-2 border-slate-300 dark:border-slate-600 shadow-lg hover:scale-105 transition-transform flex items-center justify-center cursor-pointer"
        }
      >
        {isUser ? getInitials(user.displayName) : <User className="w-5 h-5" />}
        <span
          className={
            isUser
              ? "absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-[#0f1d32]"
              : "absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-amber-400 border-2 border-white dark:border-[#0f1d32]"
          }
        />
      </button>
    </div>
  );
}
