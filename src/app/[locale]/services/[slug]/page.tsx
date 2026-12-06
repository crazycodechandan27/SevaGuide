import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  ClipboardList,
  Info,
  Calendar,
  AlertTriangle,
  ChevronRight,
  ShieldAlert,
  MapPin,
  Phone,
} from "lucide-react";
import { Link, routing } from "@/i18n/routing";
import { fetchAllServices, fetchServiceBySlug } from "@/lib/services-repo";
import { CATEGORIES } from "@/data/categories";
import { DemoNoticeBanner } from "@/components/ui/DemoNoticeBanner";
import { DocumentChecklist } from "@/components/services/DocumentChecklist";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { formatDate } from "@/lib/utils";

interface ServiceDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const allServices = await fetchAllServices();
  const params: { locale: string; slug: string }[] = [];
  for (const locale of routing.locales) {
    for (const s of allServices) {
      params.push({ locale, slug: s.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const currentLocale = locale as "en" | "kn";
  const service = await fetchServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title[currentLocale],
    description: service.shortDescription[currentLocale],
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const service = await fetchServiceBySlug(slug);
  if (!service) notFound();

  const currentLocale = locale as "en" | "kn";
  const tDetail = await getTranslations({ locale, namespace: "serviceDetail" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  const category = CATEGORIES.find((c) => c.id === service.category);
  const primaryTitle = service.title[currentLocale];
  const secondaryTitle =
    currentLocale === "en" ? service.title.kn : service.title.en;

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#070f1e]">
      {/* Breadcrumb */}
      <div className="bg-white dark:bg-[#0b192c] border-b border-slate-200 dark:border-slate-800">
        <div className="container-main py-3 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <Link href="/" className="hover:text-teal-700 dark:hover:text-teal-300 font-medium transition-colors">
            {tDetail("home")}
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-500" />
          <Link
            href="/services"
            className="hover:text-teal-700 dark:hover:text-teal-300 font-medium transition-colors"
          >
            {tDetail("services")}
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-500" />
          <span className="text-slate-950 dark:text-white font-semibold truncate">
            {primaryTitle}
          </span>
        </div>
      </div>

      <div className="container-main py-8 lg:py-12">
        {/* Back button */}
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors mb-6 no-print"
        >
          <ArrowLeft className="w-4 h-4" /> {tCommon("backToServices")}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── Main content ── */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Service header */}
            <div className="bg-white dark:bg-[#0f1d32] rounded-xl border border-slate-300/80 dark:border-slate-700 shadow-sm p-6">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {category && (
                      <span className="badge badge-teal">
                        {category.label[currentLocale]}
                      </span>
                    )}
                    {service.isVerified && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-700 px-2.5 py-1 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-300" />
                        {tCommon("verifiedBadge")}
                      </span>
                    )}
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white leading-tight">
                    {primaryTitle}
                  </h1>
                  {secondaryTitle && (
                    <p className="text-slate-700 dark:text-slate-300 font-medium mt-1 text-base">
                      {secondaryTitle}
                    </p>
                  )}
                </div>
              </div>
              <p className="mt-4 text-slate-800 dark:text-slate-200 leading-relaxed">
                {service.fullDescription[currentLocale]}
              </p>
              {!service.isVerified && (
                <DemoNoticeBanner variant="compact" className="mt-5" />
              )}
            </div>

            {/* Eligibility */}
            <ScrollReveal delay={60}>
              <div className="bg-white dark:bg-[#0f1d32] rounded-xl border border-slate-300/80 dark:border-slate-700 shadow-sm p-6">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-950 dark:text-white mb-4">
                  <CheckCircle2 className="w-5 h-5 text-teal-700 dark:text-teal-300" />
                  {tDetail("eligibility")}
                </h2>
                <div className="flex flex-col gap-3">
                  {service.eligibility.map((item, i) => (
                    <div
                      key={i}
                      className="flex flex-col sm:flex-row gap-1 sm:gap-4 py-3 border-b border-slate-200 dark:border-slate-700 last:border-0 last:pb-0"
                    >
                      <span className="text-sm font-semibold text-slate-900 dark:text-white sm:w-48 flex-shrink-0">
                        {item.label[currentLocale]}
                      </span>
                      <span className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                        {item.description[currentLocale]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Before You Apply — Common Rejection Warnings */}
            {service.beforeYouApply && service.beforeYouApply.length > 0 && (
              <ScrollReveal delay={90}>
                <div className="bg-amber-50/90 dark:bg-amber-950/50 rounded-xl border border-amber-300 dark:border-amber-700/60 shadow-sm p-6">
                  <h2 className="flex items-center gap-2 text-lg font-semibold text-amber-950 dark:text-amber-100 mb-3">
                    <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-300" />
                    {tDetail("beforeYouApply")}
                  </h2>
                  <ul className="space-y-2.5">
                    {service.beforeYouApply.map((tip, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-amber-950 dark:text-amber-100 leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-700 dark:bg-amber-300 flex-shrink-0" />
                        <span>{tip[currentLocale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            )}

            {/* Interactive Required Documents Checklist */}
            <ScrollReveal delay={90}>
              <DocumentChecklist documents={service.documents} />
            </ScrollReveal>

            {/* Application Steps */}
            <ScrollReveal delay={90}>
              <div className="bg-white dark:bg-[#0f1d32] rounded-xl border border-slate-300/80 dark:border-slate-700 shadow-sm p-6">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-950 dark:text-white mb-5">
                  <ClipboardList className="w-5 h-5 text-teal-700 dark:text-teal-300" />
                  {tDetail("howToApply")}
                </h2>
                <ol className="relative flex flex-col gap-0">
                  {service.applicationSteps.map((step, i) => (
                    <li
                      key={step.step}
                      className="flex gap-4 pb-6 last:pb-0 relative"
                    >
                      {/* Connecting line */}
                      {i < service.applicationSteps.length - 1 && (
                        <div className="absolute left-4 top-8 bottom-0 w-px bg-slate-300 dark:bg-slate-700" />
                      )}
                      <span className="relative z-10 w-8 h-8 rounded-full bg-teal-700 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                        {step.step}
                      </span>
                      <div className="pt-1">
                        <p className="font-semibold text-slate-950 dark:text-white text-sm">
                          {step.title[currentLocale]}
                        </p>
                        <p className="text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                          {step.description[currentLocale]}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </ScrollReveal>
          </div>

          {/* ── Sidebar ── */}
          <div className="flex flex-col gap-5 no-print">
            {/* Apply CTA */}
            <ScrollReveal delay={60}>
              <div className="bg-gradient-to-br from-[#0b192c] to-teal-800 rounded-xl p-5 text-white shadow-sm">
                <h3 className="font-semibold text-base">
                  {tCommon("applyOnPortal")}
                </h3>
                <p className="text-slate-100 text-sm mt-1 mb-4 leading-relaxed">
                  {tCommon("guidanceOnlyNotice")}
                </p>
                <a
                  href={service.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-white text-teal-900 font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-teal-50 transition-colors w-full"
                >
                  {service.officialPortalName[currentLocale]}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </ScrollReveal>

            {/* Online & Offline Access + Helplines */}
            {service.accessInfo && (
              <ScrollReveal delay={120}>
                <div className="bg-white dark:bg-[#0f1d32] rounded-xl border border-slate-300/80 dark:border-slate-700 shadow-sm p-5">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white mb-3">
                    <MapPin className="w-4 h-4 text-teal-700 dark:text-teal-300" />
                    {tDetail("onlineAndOffline")}
                  </h3>
                  <div className="space-y-3">
                    {service.accessInfo.offlineCenters && (
                      <div>
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-0.5">
                          {tDetail("offlineCentersLabel")}
                        </p>
                        <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                          {service.accessInfo.offlineCenters[currentLocale]}
                        </p>
                      </div>
                    )}
                    {service.accessInfo.helpline && (
                      <div className="flex items-center gap-2 pt-1">
                        <Phone className="w-4 h-4 text-teal-700 dark:text-teal-300 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                            {tDetail("helplineLabel")}
                          </p>
                          <p className="text-sm font-bold text-slate-950 dark:text-white">
                            {service.accessInfo.helpline}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* Source & verification */}
            <ScrollReveal delay={150}>
              <div className="bg-white dark:bg-[#0f1d32] rounded-xl border border-slate-300/80 dark:border-slate-700 shadow-sm p-5">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  <Info className="w-4 h-4 text-teal-700 dark:text-teal-300" />
                  {tDetail("sourceInformation")}
                </h3>
                <div className="flex flex-col gap-2.5">
                  <div>
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-0.5">
                      {tCommon("source")}
                    </p>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {service.source.name[currentLocale]}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-0.5">
                      {tDetail("officialUrl")}
                    </p>
                    <a
                      href={service.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-teal-700 dark:text-teal-300 hover:text-teal-800 inline-flex items-center gap-1 break-all"
                    >
                      {service.source.url.replace("https://", "")}
                      <ExternalLink className="w-3 h-3 flex-shrink-0" />
                    </a>
                  </div>
                  <div className="flex items-center gap-1.5 pt-1">
                    <Calendar className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      {tCommon("lastChecked")}:{" "}
                      <span className="text-slate-950 dark:text-white font-semibold">
                        {formatDate(service.lastVerifiedDate, currentLocale)}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Disclaimer */}
            <ScrollReveal delay={180}>
              <div className="bg-amber-50 dark:bg-amber-950/50 rounded-xl border border-amber-300 dark:border-amber-700/60 p-5">
                <div className="flex items-start gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-300 flex-shrink-0 mt-0.5" />
                  <h3 className="text-sm font-bold text-amber-950 dark:text-amber-100">
                    {tCommon("importantDisclaimer")}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
                  {tCommon("disclaimerDetail")}
                </p>
              </div>
            </ScrollReveal>

            {/* Back link */}
            <Link
              href="/services"
              className="btn-secondary w-full justify-center text-sm"
            >
              <ArrowLeft className="w-4 h-4" /> {tDetail("browseOtherServices")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
