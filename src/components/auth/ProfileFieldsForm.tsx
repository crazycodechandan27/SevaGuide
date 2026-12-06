"use client";

import { useTranslations } from "next-intl";
import type {
  GenderOption,
  IncomeBracketOption,
  OccupationOption,
  ResidenceTypeOption,
  SocialCategoryOption,
  UserEligibilityProfile,
} from "@/types/auth";

interface ProfileFieldsFormProps {
  profile: UserEligibilityProfile;
  onChange: (next: UserEligibilityProfile) => void;
}

export const EMPTY_PROFILE: UserEligibilityProfile = {
  age: null,
  gender: null,
  occupation: null,
  socialCategory: null,
  incomeBracket: null,
  residenceType: null,
  isFarmerFamily: false,
  isPwD: false,
};

const selectClassName =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091324] px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600 dark:focus:border-teal-400";

export function ProfileFieldsForm({
  profile,
  onChange,
}: ProfileFieldsFormProps) {
  const t = useTranslations("auth");

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-[#091324]/70 p-3.5">
      <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
        {t("eligibilityHeading")}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Age */}
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            {t("ageLabel")}
          </label>
          <input
            type="number"
            min={1}
            max={120}
            value={profile.age ?? ""}
            onChange={(e) => {
              const v = e.target.value;
              onChange({
                ...profile,
                age: v ? Number(v) : null,
              });
            }}
            placeholder={t("agePlaceholder")}
            className={selectClassName}
          />
        </div>

        {/* Gender */}
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            {t("genderLabel")}
          </label>
          <select
            value={profile.gender ?? ""}
            onChange={(e) =>
              onChange({
                ...profile,
                gender: (e.target.value || null) as GenderOption | null,
              })
            }
            className={selectClassName}
          >
            <option value="">{t("selectOption")}</option>
            <option value="male">{t("genderMale")}</option>
            <option value="female">{t("genderFemale")}</option>
            <option value="other">{t("genderOther")}</option>
          </select>
        </div>

        {/* Occupation / Study Level */}
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            {t("occupationLabel")}
          </label>
          <select
            value={profile.occupation ?? ""}
            onChange={(e) =>
              onChange({
                ...profile,
                occupation: (e.target.value || null) as OccupationOption | null,
              })
            }
            className={selectClassName}
          >
            <option value="">{t("selectOption")}</option>
            <option value="student-school">{t("occStudentSchool")}</option>
            <option value="student-puc-iti-diploma">{t("occStudentPuc")}</option>
            <option value="student-ug-pg">{t("occStudentUgPg")}</option>
            <option value="unemployed-graduate">{t("occUnemployedGrad")}</option>
            <option value="farmer">{t("occFarmer")}</option>
            <option value="worker-lwf">{t("occWorkerLwf")}</option>
            <option value="self-employed">{t("occSelfEmployed")}</option>
            <option value="homemaker">{t("occHomemaker")}</option>
            <option value="senior-citizen">{t("occSeniorCitizen")}</option>
            <option value="other">{t("occOther")}</option>
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            {t("categoryLabel")}
          </label>
          <select
            value={profile.socialCategory ?? ""}
            onChange={(e) =>
              onChange({
                ...profile,
                socialCategory: (e.target.value ||
                  null) as SocialCategoryOption | null,
              })
            }
            className={selectClassName}
          >
            <option value="">{t("selectOption")}</option>
            <option value="general">{t("catGeneral")}</option>
            <option value="obc-cat1">{t("catObcCat1")}</option>
            <option value="obc-2a-3a-3b">{t("catObcOther")}</option>
            <option value="sc">{t("catSc")}</option>
            <option value="st">{t("catSt")}</option>
            <option value="minority">{t("catMinority")}</option>
          </select>
        </div>

        {/* Annual Family Income */}
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            {t("incomeLabel")}
          </label>
          <select
            value={profile.incomeBracket ?? ""}
            onChange={(e) =>
              onChange({
                ...profile,
                incomeBracket: (e.target.value ||
                  null) as IncomeBracketOption | null,
              })
            }
            className={selectClassName}
          >
            <option value="">{t("selectOption")}</option>
            <option value="below-1l">{t("incBelow1L")}</option>
            <option value="1l-to-2.5l">{t("inc1To2_5L")}</option>
            <option value="2.5l-to-3.5l">{t("inc2_5To3_5L")}</option>
            <option value="above-3.5l">{t("incAbove3_5L")}</option>
          </select>
        </div>

        {/* Residence Area */}
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            {t("residenceLabel")}
          </label>
          <select
            value={profile.residenceType ?? ""}
            onChange={(e) =>
              onChange({
                ...profile,
                residenceType: (e.target.value ||
                  null) as ResidenceTypeOption | null,
              })
            }
            className={selectClassName}
          >
            <option value="">{t("selectOption")}</option>
            <option value="rural">{t("resRural")}</option>
            <option value="urban">{t("resUrban")}</option>
          </select>
        </div>
      </div>

      {/* Extra Eligibility Flags */}
      <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
        <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={profile.isFarmerFamily}
            onChange={(e) =>
              onChange({ ...profile, isFarmerFamily: e.target.checked })
            }
            className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-teal-600 focus:ring-teal-500"
          />
          <span>{t("farmerFamilyCheck")}</span>
        </label>

        <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={profile.isPwD}
            onChange={(e) =>
              onChange({ ...profile, isPwD: e.target.checked })
            }
            className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-teal-600 focus:ring-teal-500"
          />
          <span>{t("pwdCheck")}</span>
        </label>
      </div>
    </div>
  );
}
