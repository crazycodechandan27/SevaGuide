"use client";

import { useEffect, useLayoutEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import {
  ShieldCheck,
  UserCheck,
  UserPlus,
  Compass,
  X,
  Lock,
  Globe,
} from "lucide-react";
import { usePathname, useRouter } from "@/i18n/routing";
import { useAuth } from "@/components/auth/AuthContext";
import {
  EMPTY_PROFILE,
  ProfileFieldsForm,
} from "@/components/auth/ProfileFieldsForm";
import type { UserEligibilityProfile } from "@/types/auth";
import { cn } from "@/lib/utils";

type AuthTab = "guest" | "login" | "register";

export function AuthGateModal() {
  const {
    status,
    user,
    profileEditorOpen,
    setProfileEditorOpen,
    loginAsGuest,
    loginUser,
    registerUser,
    updateProfile,
  } = useAuth();
  const t = useTranslations("auth");
  const tCommon = useTranslations("common");
  const locale = useLocale() as "en" | "kn";
  const router = useRouter();
  const pathname = usePathname();

  const switchLanguage = (newLocale: "en" | "kn") => {
    if (newLocale === locale) return;
    const search = typeof window !== "undefined" ? window.location.search : "";
    router.replace(`${pathname}${search}`, { locale: newLocale });
  };

  const [tab, setTab] = useState<AuthTab>("guest");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [profile, setProfile] = useState<UserEligibilityProfile>(EMPTY_PROFILE);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Preserve selected tab across locale switches inside the Welcome/Login gate
  useLayoutEffect(() => {
    try {
      const savedTab = window.sessionStorage.getItem("sevaguide-auth-tab");
      if (
        savedTab === "guest" ||
        savedTab === "login" ||
        savedTab === "register"
      ) {
        setTab(savedTab);
      }
    } catch {
      // Ignore
    }
  }, []);

  // Sync existing profile when opening Edit Profile modal
  useEffect(() => {
    if (profileEditorOpen && user) {
      setProfile(user.profile);
      setError(null);
    }
  }, [profileEditorOpen, user]);

  // Reset error on tab switch and persist tab choice during gate navigation
  const switchTab = (next: AuthTab) => {
    setTab(next);
    setError(null);
    try {
      window.sessionStorage.setItem("sevaguide-auth-tab", next);
    } catch {
      // Ignore
    }
  };

  // Show Edit Profile modal when requested by logged-in user
  if (profileEditorOpen && status === "user") {
    const handleSaveProfile = async (e: FormEvent) => {
      e.preventDefault();
      setSubmitting(true);
      setError(null);
      const res = await updateProfile(profile);
      setSubmitting(false);
      if (!res.ok) {
        setError(res.error ?? "Failed to update details.");
      } else {
        setProfileEditorOpen(false);
      }
    };

    return (
      <div
        className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label={t("editProfileTitle")}
      >
        <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#0f1d32] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden my-auto">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/70 border border-teal-200 dark:border-teal-800 flex items-center justify-center">
                <UserCheck className="w-4 h-4 text-teal-700 dark:text-teal-300" />
              </span>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {t("editProfileTitle")}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setProfileEditorOpen(false)}
              className="p-1.5 rounded-lg text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label={t("close")}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSaveProfile} className="p-5 space-y-4">
            <ProfileFieldsForm profile={profile} onChange={setProfile} />

            {error && (
              <p className="text-xs font-medium text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setProfileEditorOpen(false)}
                className="btn-secondary text-sm"
              >
                {t("close")}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary text-sm"
              >
                {submitting ? t("savingProfile") : t("saveProfileButton")}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Only show the login/guest gate when user is unauthenticated
  if (status !== "unauthenticated") {
    return null;
  }

  const handleGuestSubmit = async () => {
    setSubmitting(true);
    setError(null);
    await loginAsGuest();
    setSubmitting(false);
  };

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const res = await loginUser({
      name,
      password,
    });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? "Incorrect name or password.");
    } else {
      setPassword("");
      setConfirmPassword("");
    }
  };

  const handleRegisterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError(t("passwordMismatch"));
      return;
    }
    setSubmitting(true);
    setError(null);
    const res = await registerUser({
      name,
      password,
      profile,
    });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? "Could not create account.");
    } else {
      setPassword("");
      setConfirmPassword("");
    }
  };

  const inputClassName =
    "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091324] px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600 dark:focus:border-teal-400";

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={t("welcomeTitle")}
    >
      <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#0f1d32] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#0b192c] via-[#102642] to-teal-900 text-white px-6 py-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="SevaGuide logo"
                width={40}
                height={40}
                priority
                className="w-10 h-10 rounded-xl shadow-sm ring-1 ring-teal-400/40 shrink-0"
              />
              <h2 className="text-lg font-bold tracking-tight">
                {t("welcomeTitle")}
              </h2>
            </div>

            {/* Bilingual Language Switcher directly inside Login/Register modal */}
            <div
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 border border-white/20 p-1"
              role="group"
              aria-label={tCommon("switchLanguage")}
            >
              <Globe className="w-3.5 h-3.5 text-teal-300 ml-1.5 mr-0.5 shrink-0" />
              <button
                type="button"
                onClick={() => switchLanguage("en")}
                className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer",
                  locale === "en"
                    ? "bg-teal-500 text-white shadow-xs"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                )}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => switchLanguage("kn")}
                className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-semibold font-kannada transition-colors cursor-pointer",
                  locale === "kn"
                    ? "bg-teal-500 text-white shadow-xs"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                )}
              >
                ಕನ್ನಡ
              </button>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-200">
            {t("welcomeSubtitle")}
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-950/60 border border-teal-400/30 text-[11px] font-medium text-teal-100">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-300 shrink-0" />
            <span>{t("privacyPromise")}</span>
          </div>
        </div>

        {/* 3 Mode Switcher Tabs */}
        <div className="grid grid-cols-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#091324]">
          <button
            type="button"
            onClick={() => switchTab("guest")}
            className={cn(
              "flex items-center justify-center gap-1.5 py-3 px-2 text-xs sm:text-sm font-semibold border-b-2 transition-colors",
              tab === "guest"
                ? "border-teal-600 dark:border-teal-400 text-teal-800 dark:text-teal-200 bg-white dark:bg-[#0f1d32]"
                : "border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>{t("tabGuest")}</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab("login")}
            className={cn(
              "flex items-center justify-center gap-1.5 py-3 px-2 text-xs sm:text-sm font-semibold border-b-2 transition-colors",
              tab === "login"
                ? "border-teal-600 dark:border-teal-400 text-teal-800 dark:text-teal-200 bg-white dark:bg-[#0f1d32]"
                : "border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <Lock className="w-4 h-4 shrink-0" />
            <span>{t("tabLogin")}</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab("register")}
            className={cn(
              "flex items-center justify-center gap-1.5 py-3 px-2 text-xs sm:text-sm font-semibold border-b-2 transition-colors",
              tab === "register"
                ? "border-teal-600 dark:border-teal-400 text-teal-800 dark:text-teal-200 bg-white dark:bg-[#0f1d32]"
                : "border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <UserPlus className="w-4 h-4 shrink-0" />
            <span>{t("tabRegister")}</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          {tab === "guest" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#091324] p-4">
                <h3 className="font-semibold text-sm text-slate-900 dark:text-slate-100 mb-1.5">
                  {t("guestTitle")}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t("guestDesc")}
                </p>
              </div>
              <button
                type="button"
                disabled={submitting}
                onClick={handleGuestSubmit}
                className="btn-primary w-full justify-center py-2.5 text-sm"
              >
                {t("guestButton")}
              </button>
            </div>
          )}

          {tab === "login" && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    {t("nameLabel")}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t("namePlaceholder")}
                    className={inputClassName}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    {t("passwordLabel")}
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t("passwordPlaceholder")}
                    className={inputClassName}
                  />
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#091324] border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2">
                {t("loginSavedNote")}
              </p>

              {error && (
                <p className="text-xs font-medium text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full justify-center py-2.5 text-sm"
              >
                {submitting ? t("loggingIn") : t("loginButton")}
              </button>
            </form>
          )}

          {tab === "register" && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    {t("nameLabel")}
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={40}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t("namePlaceholder")}
                    className={inputClassName}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    {t("passwordLabel")}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={4}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t("passwordPlaceholder")}
                    className={inputClassName}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    {t("confirmPasswordLabel")}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={4}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={t("confirmPasswordPlaceholder")}
                    className={inputClassName}
                  />
                </div>
              </div>

              <ProfileFieldsForm profile={profile} onChange={setProfile} />

              {error && (
                <p className="text-xs font-medium text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full justify-center py-2.5 text-sm"
              >
                {submitting ? t("creatingAccount") : t("createAccountButton")}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
