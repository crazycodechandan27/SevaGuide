"use client";

import { useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  Sparkles,
  SlidersHorizontal,
  CheckCircle2,
  ArrowRight,
  Lock,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { useAuth } from "@/components/auth/AuthContext";
import { matchServicesForProfile } from "@/lib/eligibility-matcher";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getStaggerDelay } from "@/lib/utils";
import type { GovernmentService } from "@/types/service";

interface ForYouClientProps {
  services: GovernmentService[];
}

export function ForYouClient({ services }: ForYouClientProps) {
  const { status, user, setProfileEditorOpen, logout } = useAuth();
  const locale = useLocale() as "en" | "kn";
  const t = useTranslations("forYou");
  const tAuth = useTranslations("auth");

  const matches = useMemo(() => {
    if (status !== "user" || !user) return [];
    return matchServicesForProfile(services, user.profile);
  }, [services, status, user]);

  if (status === "loading") {
    return (
      <div className="container-main py-16 text-center text-sm text-slate-500 dark:text-slate-400">
        Loading…
      </div>
    );
  }

  if (status !== "user" || !user) {
    return (
      <div className="container-main py-16">
        <div className="max-w-lg mx-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0f1d32] p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-950/70 border border-teal-200 dark:border-teal-800 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-6 h-6 text-teal-700 dark:text-teal-300" />
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            {t("guestBlockedTitle")}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            {t("guestBlockedDesc")}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => void logout()}
              className="btn-primary text-sm w-full sm:w-auto justify-center"
            >
              {t("switchAccountCta")}
            </button>
            <Link
              href="/services"
              className="btn-secondary text-sm w-full sm:w-auto justify-center"
            >
              {t("browseAllCta")}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const p = user.profile;
  const hasAnyDetail =
    p.age !== null ||
    p.gender !== null ||
    p.occupation !== null ||
    p.socialCategory !== null ||
    p.incomeBracket !== null ||
    p.residenceType !== null ||
    p.isFarmerFamily ||
    p.isPwD;

  const summaryItems: string[] = [];
  if (p.age !== null) summaryItems.push(`${tAuth("ageLabel")}: ${p.age}`);
  if (p.gender) {
    const gMap = {
      male: tAuth("genderMale"),
      female: tAuth("genderFemale"),
      other: tAuth("genderOther"),
    };
    summaryItems.push(gMap[p.gender]);
  }
  if (p.occupation) {
    const oMap = {
      "student-school": tAuth("occStudentSchool"),
      "student-puc-iti-diploma": tAuth("occStudentPuc"),
      "student-ug-pg": tAuth("occStudentUgPg"),
      "unemployed-graduate": tAuth("occUnemployedGrad"),
      farmer: tAuth("occFarmer"),
      "worker-lwf": tAuth("occWorkerLwf"),
      "self-employed": tAuth("occSelfEmployed"),
      homemaker: tAuth("occHomemaker"),
      "senior-citizen": tAuth("occSeniorCitizen"),
      other: tAuth("occOther"),
    };
    summaryItems.push(oMap[p.occupation]);
  }
  if (p.socialCategory) {
    const cMap = {
      general: tAuth("catGeneral"),
      "obc-cat1": tAuth("catObcCat1"),
      "obc-2a-3a-3b": tAuth("catObcOther"),
      sc: tAuth("catSc"),
      st: tAuth("catSt"),
      minority: tAuth("catMinority"),
    };
    summaryItems.push(cMap[p.socialCategory]);
  }
  if (p.incomeBracket) {
    const iMap = {
      "below-1l": tAuth("incBelow1L"),
      "1l-to-2.5l": tAuth("inc1To2_5L"),
      "2.5l-to-3.5l": tAuth("inc2_5To3_5L"),
      "above-3.5l": tAuth("incAbove3_5L"),
    };
    summaryItems.push(iMap[p.incomeBracket]);
  }
  if (p.residenceType) {
    summaryItems.push(
      p.residenceType === "rural" ? tAuth("resRural") : tAuth("resUrban")
    );
  }
  if (p.isFarmerFamily) summaryItems.push(tAuth("farmerFamilyCheck"));
  if (p.isPwD) summaryItems.push(tAuth("pwdCheck"));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070f1e]">
      {/* Page Header */}
      <div className="bg-white dark:bg-[#0b192c] border-b border-slate-200 dark:border-slate-800 py-8">
        <div className="container-main flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 badge-teal mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t("badge")}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
              {t("title", { name: user.displayName })}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
              {t("subtitle")}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setProfileEditorOpen(true)}
            className="btn-secondary self-start md:self-auto text-sm inline-flex items-center gap-2 shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>{t("editDetails")}</span>
          </button>
        </div>

        {/* Profile Summary Chips */}
        {summaryItems.length > 0 && (
          <div className="container-main mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">
              {t("profileSummaryTitle")}:
            </span>
            {summaryItems.map((item) => (
              <span
                key={item}
                className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-[#0f1d32] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
              >
                {item}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Results */}
      <div className="container-main py-8">
        {!hasAnyDetail || matches.length === 0 ? (
          <div className="max-w-xl mx-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0f1d32] p-8 text-center">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
              {t("noProfileTitle")}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">
              {t("noProfileDesc")}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setProfileEditorOpen(true)}
                className="btn-primary text-sm"
              >
                {t("editDetails")}
              </button>
              <Link href="/services" className="btn-secondary text-sm inline-flex items-center gap-1.5">
                <span>{t("browseAllCta")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-4">
              {t("matchedCount", { count: matches.length })}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {matches.map(({ service, matchReasons }, index) => {
                const reasons = matchReasons[locale];
                return (
                  <ScrollReveal
                    key={service.id}
                    delay={getStaggerDelay(index % 3, 90)}
                    className="h-full"
                  >
                    <div className="h-full flex flex-col gap-2">
                      <ServiceCard service={service} className="flex-1" />
                      {reasons.length > 0 && (
                        <div className="rounded-lg border border-teal-200 dark:border-teal-800/70 bg-teal-50/70 dark:bg-teal-950/30 px-3 py-2">
                          <p className="text-[11px] font-semibold text-teal-800 dark:text-teal-300 mb-1">
                            {t("whyItMatches")}
                          </p>
                          <ul className="space-y-1">
                            {reasons.map((r) => (
                              <li
                                key={r}
                                className="flex items-start gap-1.5 text-xs text-teal-900 dark:text-teal-100"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
