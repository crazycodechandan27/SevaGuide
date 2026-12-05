import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  FileText,
  ClipboardList,
  Info,
  Calendar,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";
import { Link, routing } from "@/i18n/routing";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { CATEGORIES } from "@/data/categories";
import { DemoNoticeBanner } from "@/components/ui/DemoNoticeBanner";
import { formatDate } from "@/lib/utils";

interface ServiceDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of routing.locales) {
    for (const s of SERVICES) {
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
  const service = getServiceBySlug(slug);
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

  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const currentLocale = locale as "en" | "kn";
  const tDetail = await getTranslations({ locale, namespace: "serviceDetail" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  const category = CATEGORIES.find((c) => c.id === service.category);
  const primaryTitle = service.title[currentLocale];
  const secondaryTitle =
    currentLocale === "en" ? service.title.kn : service.title.en;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200">
        <div className="container-main py-3 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-900 transition-colors">
            {tDetail("home")}
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-300" />
          <Link
            href="/services"
            className="hover:text-slate-900 transition-colors"
          >
            {tDetail("services")}
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-300" />
          <span className="text-slate-800 font-medium truncate">
            {primaryTitle}
          </span>
        </div>
      </div>

      <div className="container-main py-8 lg:py-12">
        {/* Back button */}
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> {tCommon("backToServices")}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── Main content ── */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Service header */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  {category && (
                    <span className="badge badge-teal mb-3">
                      {category.label[currentLocale]}
                    </span>
                  )}
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                    {primaryTitle}
                  </h1>
                  {secondaryTitle && (
                    <p className="text-slate-400 mt-1 text-base">
                      {secondaryTitle}
                    </p>
                  )}
                </div>
              </div>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {service.fullDescription[currentLocale]}
              </p>
              <DemoNoticeBanner variant="compact" className="mt-5" />
            </div>

            {/* Eligibility */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 mb-4">
                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                {tDetail("eligibility")}
              </h2>
              <div className="flex flex-col gap-3">
                {service.eligibility.map((item, i) => (
                  <div
                    key={i}
                    className="flex flex-col sm:flex-row gap-1 sm:gap-4 py-3 border-b border-slate-100 last:border-0 last:pb-0"
                  >
                    <span className="text-sm font-semibold text-slate-700 sm:w-48 flex-shrink-0">
                      {item.label[currentLocale]}
                    </span>
                    <span className="text-sm text-slate-600 leading-relaxed">
                      {item.description[currentLocale]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Required Documents */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 mb-4">
                <FileText className="w-5 h-5 text-teal-600" />
                {tDetail("requiredDocuments")}
              </h2>
              <ul className="flex flex-col gap-3">
                {service.documents.map((doc, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-slate-800">
                        {doc.name[currentLocale]}
                      </p>
                      {doc.notes && (
                        <p className="text-xs text-slate-500 mt-0.5">
                          {doc.notes[currentLocale]}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Application Steps */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 mb-5">
                <ClipboardList className="w-5 h-5 text-teal-600" />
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
                      <div className="absolute left-4 top-8 bottom-0 w-px bg-slate-200" />
                    )}
                    <span className="relative z-10 w-8 h-8 rounded-full bg-teal-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                      {step.step}
                    </span>
                    <div className="pt-1">
                      <p className="font-semibold text-slate-900 text-sm">
                        {step.title[currentLocale]}
                      </p>
                      <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                        {step.description[currentLocale]}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* ── Sidebar ── */}
          <div className="flex flex-col gap-5">
            {/* Apply CTA */}
            <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl p-5 text-white shadow-sm">
              <h3 className="font-semibold text-base">
                {tCommon("applyOnPortal")}
              </h3>
              <p className="text-teal-100 text-sm mt-1 mb-4 leading-relaxed">
                {tCommon("guidanceOnlyNotice")}
              </p>
              <a
                href={service.officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-white text-teal-700 font-semibold text-sm px-4 py-2.5 rounded-lg hover:bg-teal-50 transition-colors w-full"
              >
                {service.officialPortalName[currentLocale]}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Source & verification */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                <Info className="w-4 h-4 text-slate-400" />
                {tDetail("sourceInformation")}
              </h3>
              <div className="flex flex-col gap-2.5">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">
                    {tCommon("source")}
                  </p>
                  <p className="text-sm text-slate-700">
                    {service.source.name[currentLocale]}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">
                    {tDetail("officialUrl")}
                  </p>
                  <a
                    href={service.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-teal-600 hover:text-teal-700 inline-flex items-center gap-1 break-all"
                  >
                    {service.source.url.replace("https://", "")}
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                  </a>
                </div>
                <div className="flex items-center gap-1.5 pt-1">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <p className="text-xs text-slate-500">
                    {tCommon("lastChecked")}:{" "}
                    <span className="text-slate-700 font-medium">
                      {formatDate(service.lastVerifiedDate, currentLocale)}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="bg-amber-50 rounded-xl border border-amber-200 p-5">
              <div className="flex items-start gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <h3 className="text-sm font-semibold text-amber-900">
                  {tCommon("importantDisclaimer")}
                </h3>
              </div>
              <p className="text-xs text-amber-800 leading-relaxed">
                {tCommon("disclaimerDetail")}
              </p>
            </div>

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
