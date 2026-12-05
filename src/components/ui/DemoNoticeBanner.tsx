"use client";

import { AlertTriangle, Info } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

interface DemoNoticeBannerProps {
  variant?: "compact" | "full";
  className?: string;
}

export function DemoNoticeBanner({ variant = "full", className }: DemoNoticeBannerProps) {
  const t = useTranslations("common");

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2.5",
          className
        )}
      >
        <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-amber-800 leading-relaxed">
          {t("demoNoticeCompact")}
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-4",
        className
      )}
    >
      <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-semibold text-amber-900">{t("demoNoticeFullTitle")}</p>
        <p className="text-sm text-amber-800 mt-1 leading-relaxed">
          {t("demoNoticeFullText")}
        </p>
      </div>
    </div>
  );
}

interface DisclaimerBadgeProps {
  className?: string;
}

export function DisclaimerBadge({ className }: DisclaimerBadgeProps) {
  const t = useTranslations("common");

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 bg-slate-100 text-slate-600 text-xs px-3 py-1.5 rounded-full border border-slate-200",
        className
      )}
    >
      <Info className="w-3.5 h-3.5" />
      {t("disclaimerBadge")}
    </div>
  );
}
