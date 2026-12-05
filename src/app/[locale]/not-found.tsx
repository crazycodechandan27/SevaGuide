"use client";

import { useTranslations } from "next-intl";
import { Search, ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/routing";

export default function NotFound() {
  const tNotFound = useTranslations("notFound");
  const tCommon = useTranslations("common");

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-6">
        <Search className="w-7 h-7 text-slate-400" />
      </div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">
        {tNotFound("title")}
      </h1>
      <p className="text-slate-500 max-w-sm mb-8">
        {tNotFound("description")}
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/" className="btn-primary">
          <ArrowLeft className="w-4 h-4" /> {tCommon("backToHome")}
        </Link>
        <Link href="/services" className="btn-secondary">
          {tCommon("browseServices")}
        </Link>
      </div>
    </div>
  );
}
