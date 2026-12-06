"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, FileText, CheckCircle2 } from "lucide-react";
import { Link } from "@/i18n/routing";
import type { GovernmentService } from "@/types/service";
import { CATEGORIES } from "@/data/categories";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: GovernmentService;
  variant?: "default" | "compact";
  className?: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  identity: "bg-blue-50 text-blue-800 border-blue-200",
  "land-revenue": "bg-amber-50 text-amber-800 border-amber-200",
  "social-welfare": "bg-rose-50 text-rose-800 border-rose-200",
  education: "bg-violet-50 text-violet-800 border-violet-200",
  health: "bg-green-50 text-green-800 border-green-200",
  business: "bg-orange-50 text-orange-800 border-orange-200",
  utilities: "bg-cyan-50 text-cyan-800 border-cyan-200",
  agriculture: "bg-lime-50 text-lime-800 border-lime-200",
  energy: "bg-amber-50 text-amber-800 border-amber-200",
  "women-child": "bg-rose-50 text-rose-800 border-rose-200",
  "food-civil-supplies": "bg-amber-50 text-amber-800 border-amber-200",
  transport: "bg-indigo-50 text-indigo-800 border-indigo-200",
  rdpr: "bg-emerald-50 text-emerald-800 border-emerald-200",
  "industries-commerce": "bg-indigo-50 text-indigo-800 border-indigo-200",
};

export function ServiceCard({ service, variant = "default", className }: ServiceCardProps) {
  const locale = useLocale() as "en" | "kn";
  const t = useTranslations("common");

  const category = CATEGORIES.find((c) => c.id === service.category);
  const colorClass = CATEGORY_COLORS[service.category] ?? "bg-slate-50 text-slate-600 border-slate-200";

  const primaryTitle = service.title[locale];
  const secondaryTitle = locale === "en" ? service.title.kn : service.title.en;

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "card group flex flex-col p-5 gap-4 hover:border-teal-200",
        className
      )}
    >
      {/* Category badge + verified indicator */}
      <div className="flex items-start justify-between gap-2">
        <span className={cn("badge border text-xs", colorClass)}>
          {category ? category.label[locale] : service.category}
        </span>
        {service.isVerified ? (
          <span
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full flex-shrink-0"
            title={t("verifiedBadge")}
          >
            <CheckCircle2 className="w-3 h-3 text-emerald-700" />
            {t("verifiedBadge")}
          </span>
        ) : (
          <FileText className="w-4 h-4 text-slate-500 group-hover:text-teal-700 transition-colors flex-shrink-0" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="font-semibold text-slate-950 dark:text-white text-base leading-snug group-hover:text-teal-800 dark:group-hover:text-teal-300 transition-colors">
          {primaryTitle}
        </h3>
        {secondaryTitle && (
          <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-0.5">{secondaryTitle}</p>
        )}
        {variant === "default" && (
          <p className="text-sm text-slate-700 dark:text-slate-200 mt-2.5 line-clamp-3 leading-relaxed">
            {service.shortDescription[locale]}
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          {t("documentsCount", { count: service.documents.length })}
        </span>
        <span className="text-xs font-semibold text-teal-700 dark:text-teal-300 flex items-center gap-1 group-hover:gap-2 transition-all">
          {t("viewDetails")}
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}
