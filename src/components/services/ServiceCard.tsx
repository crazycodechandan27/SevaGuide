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
        "card group flex flex-col p-5 gap-4 hover:border-teal-200",
        className
      )}
    >
      {/* Category badge */}
      <div className="flex items-start justify-between gap-2">
        <span className={cn("badge border text-xs", colorClass)}>
          {category ? category.label[locale] : service.category}
        </span>
        <FileText className="w-4 h-4 text-slate-500 group-hover:text-teal-700 transition-colors flex-shrink-0" />
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="font-semibold text-slate-950 text-base leading-snug group-hover:text-teal-800 transition-colors">
          {primaryTitle}
        </h3>
        {secondaryTitle && (
          <p className="text-xs font-medium text-slate-600 mt-0.5">{secondaryTitle}</p>
        )}
        {variant === "default" && (
          <p className="text-sm text-slate-700 mt-2.5 line-clamp-3 leading-relaxed">
            {service.shortDescription[locale]}
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-200">
        <span className="text-xs font-medium text-slate-600">
          {t("documentsCount", { count: service.documents.length })}
        </span>
        <span className="text-xs font-semibold text-teal-700 flex items-center gap-1 group-hover:gap-2 transition-all">
          {t("viewDetails")}
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}
