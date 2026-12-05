"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, FileText } from "lucide-react";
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
  identity: "bg-blue-50 text-blue-700 border-blue-200",
  "land-revenue": "bg-amber-50 text-amber-700 border-amber-200",
  "social-welfare": "bg-rose-50 text-rose-700 border-rose-200",
  education: "bg-violet-50 text-violet-700 border-violet-200",
  health: "bg-green-50 text-green-700 border-green-200",
  business: "bg-orange-50 text-orange-700 border-orange-200",
  utilities: "bg-cyan-50 text-cyan-700 border-cyan-200",
  agriculture: "bg-lime-50 text-lime-700 border-lime-200",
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
        "card interactive-card-lift group overflow-hidden flex flex-col p-5 gap-4 hover:border-teal-400 hover:bg-gradient-to-b hover:from-white hover:to-teal-50/40",
        className
      )}
    >
      {/* Top accent bar on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-slate-900 via-teal-600 to-teal-400 origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-300"
      />

      {/* Category badge */}
      <div className="flex items-start justify-between gap-2">
        <span className={cn("badge border text-xs transition-colors", colorClass)}>
          {category ? category.label[locale] : service.category}
        </span>
        <FileText className="w-4 h-4 text-slate-300 group-hover:text-teal-600 group-hover:scale-110 transition-all duration-200 flex-shrink-0" />
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="font-semibold text-slate-900 text-base leading-snug group-hover:text-teal-700 transition-colors">
          {primaryTitle}
        </h3>
        {secondaryTitle && (
          <p className="text-xs text-slate-400 mt-0.5">{secondaryTitle}</p>
        )}
        {variant === "default" && (
          <p className="text-sm text-slate-500 mt-2.5 line-clamp-3 leading-relaxed">
            {service.shortDescription[locale]}
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-1 border-t border-slate-100">
        <span className="text-xs text-slate-400">
          {t("documentsCount", { count: service.documents.length })}
        </span>
        <span className="text-xs font-medium text-teal-600 flex items-center gap-1 group-hover:gap-2 transition-all">
          {t("viewDetails")}
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
