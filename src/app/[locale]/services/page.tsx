import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { ServicesClient } from "@/components/services/ServicesClient";
import { fetchAllServices } from "@/lib/services-repo";

interface ServicesPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ServicesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "services" });

  return {
    title: t("pageTitle"),
    description: t("pageSubtitle"),
  };
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "services" });
  const initialServices = await fetchAllServices();

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Page header */}
      <div className="bg-white border-b border-slate-200">
        <div className="container-main py-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-950">
            {t("pageTitle")}
          </h1>
          <p className="text-slate-700 mt-1.5 text-sm sm:text-base max-w-2xl">
            {t("pageSubtitle")}
          </p>
        </div>
      </div>

      {/* Client-side search + filter + results */}
      <Suspense fallback={<div className="container-main py-12 text-slate-700">Loading...</div>}>
        <ServicesClient initialServices={initialServices} />
      </Suspense>
    </div>
  );
}
