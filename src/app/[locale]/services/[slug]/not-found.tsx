"use client";

import { useTranslations } from "next-intl";
import { ArrowLeft, FileSearch } from "lucide-react";
import { Link } from "@/i18n/routing";

export default function ServiceNotFound() {
  const t = useTranslations("notFound");

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-6">
        <FileSearch className="w-7 h-7 text-slate-400" />
      </div>
      <h1 className="text-2xl font-bold text-slate-900 mb-2">
        {t("serviceTitle")}
      </h1>
      <p className="text-slate-500 max-w-sm mb-8">
        {t("serviceDescription")}
      </p>
      <Link href="/services" className="btn-primary">
        <ArrowLeft className="w-4 h-4" /> {t("browseAll")}
      </Link>
    </div>
  );
}
