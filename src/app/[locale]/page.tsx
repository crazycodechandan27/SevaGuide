import { setRequestLocale, getTranslations } from "next-intl/server";
import {
  Search,
  ArrowRight,
  CheckCircle2,
  Shield,
  BookOpen,
  ExternalLink,
  LayoutGrid,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { getAllCategories, getFeaturedCategories } from "@/data/categories";
import { LIFE_SITUATIONS } from "@/data/life-situations";
import { fetchFeaturedServices } from "@/lib/services-repo";
import { ServiceCard } from "@/components/services/ServiceCard";
import { DisclaimerBadge } from "@/components/ui/DemoNoticeBanner";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getStaggerDelay } from "@/lib/utils";

const CATEGORY_BG: Record<string, string> = {
  identity: "bg-blue-50 border-blue-100 text-blue-700 hover:bg-blue-100",
  "land-revenue": "bg-amber-50 border-amber-100 text-amber-700 hover:bg-amber-100",
  "social-welfare": "bg-rose-50 border-rose-100 text-rose-700 hover:bg-rose-100",
  education: "bg-violet-50 border-violet-100 text-violet-700 hover:bg-violet-100",
  health: "bg-green-50 border-green-100 text-green-700 hover:bg-green-100",
  agriculture: "bg-lime-50 border-lime-100 text-lime-700 hover:bg-lime-100",
  "revenue-department": "bg-amber-50 border-amber-100 text-amber-700 hover:bg-amber-100",
  transport: "bg-indigo-50 border-indigo-100 text-indigo-700 hover:bg-indigo-100",
};

const ICON_COLOR: Record<string, string> = {
  identity: "text-blue-600",
  "land-revenue": "text-amber-600",
  "social-welfare": "text-rose-600",
  education: "text-violet-600",
  health: "text-green-600",
  agriculture: "text-lime-600",
  "revenue-department": "text-amber-600",
  transport: "text-indigo-600",
};

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tHome = await getTranslations({ locale, namespace: "home" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  const currentLocale = locale as "en" | "kn";
  const featuredServices = await fetchFeaturedServices();

  const popularTerms = [
    { label: tHome("popularIncome"), query: "income certificate" },
    { label: tHome("popularCaste"), query: "caste certificate" },
    { label: tHome("popularBhoomi"), query: "bhoomi rtc" },
    { label: tHome("popularKisan"), query: "pm kisan" },
  ];

  const howItWorks = [
    {
      step: "1",
      icon: Search,
      title: tHome("step1Title"),
      description: tHome("step1Desc"),
    },
    {
      step: "2",
      icon: BookOpen,
      title: tHome("step2Title"),
      description: tHome("step2Desc"),
    },
    {
      step: "3",
      icon: ExternalLink,
      title: tHome("step3Title"),
      description: tHome("step3Desc"),
    },
  ];

  const trustPoints = [
    {
      icon: Shield,
      title: tHome("trustCard1Title"),
      desc: tHome("trustCard1Desc"),
    },
    {
      icon: CheckCircle2,
      title: tHome("trustCard2Title"),
      desc: tHome("trustCard2Desc"),
    },
    {
      icon: ExternalLink,
      title: tHome("trustCard3Title"),
      desc: tHome("trustCard3Desc"),
    },
  ];

  // Action path for search form based on locale
  const searchAction = locale === "kn" ? "/kn/services" : "/services";

  return (
    <div className="flex flex-col">
      {/* ── Hero ── */}
      <section className="relative bg-gradient-to-br from-[#0b192c] via-[#102a4c] to-[#0f3460] text-white overflow-hidden">
        {/* Subtle pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="container-main relative py-20 md:py-28 lg:py-32">
          <div className="max-w-3xl">
            <DisclaimerBadge className="mb-6 bg-white/15 text-white border-white/30" />

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white">
              {tHome("heroHeading1")}{" "}
              <span className="text-teal-300">{tHome("heroHeading2")}</span>
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-slate-100 leading-relaxed max-w-2xl">
              {tHome("heroSubheading")}
            </p>

            {/* Search bar */}
            <form
              action={searchAction}
              method="GET"
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl"
            >
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-200" />
                <input
                  type="text"
                  enterKeyHint="search"
                  name="q"
                  placeholder={tCommon("searchPlaceholder")}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/30 text-white placeholder-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-300 focus:bg-white/20 transition-all text-sm sm:text-base"
                  aria-label={tCommon("searchPlaceholder")}
                />
              </div>
              <button
                type="submit"
                className="btn-primary bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-3.5 px-6 whitespace-nowrap"
              >
                {tCommon("searchButton")}
              </button>
            </form>

            <p className="mt-4 text-sm text-slate-200">
              {tHome("popular")}{" "}
              {popularTerms.map((item, i) => (
                <span key={item.label}>
                  <Link
                    href={`/services?q=${encodeURIComponent(item.query)}`}
                    className="underline underline-offset-2 text-teal-200 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                  {i < popularTerms.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* ── Life Situations (Goal-Based Discovery) ── */}
      <section className="py-12 bg-[#f8fafc] dark:bg-[#091324] border-b border-slate-200 dark:border-slate-800">
        <div className="container-main">
          <ScrollReveal className="text-center mb-8">
            <h2 className="section-heading">{tHome("lifeSituationsTitle")}</h2>
            <p className="section-subheading">{tHome("lifeSituationsSub")}</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {LIFE_SITUATIONS.map((sit, index) => (
              <ScrollReveal
                key={sit.id}
                delay={getStaggerDelay(index, 90)}
                className="h-full"
              >
                <Link
                  href={`/services?situation=${sit.id}`}
                  className="group h-full flex flex-col gap-2.5 p-4 rounded-xl bg-white dark:bg-[#0f1d32] border border-slate-300/80 dark:border-slate-700 hover:border-teal-600 dark:hover:border-teal-400 shadow-xs hover:shadow-md transition-all"
                >
                  <span className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-950/70 border border-teal-200 dark:border-teal-700 text-teal-700 dark:text-teal-300 flex items-center justify-center group-hover:bg-teal-700 group-hover:text-white transition-colors">
                    <CategoryIcon name={sit.icon} className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-sm text-slate-950 dark:text-white group-hover:text-teal-800 dark:group-hover:text-teal-300 leading-snug">
                      {sit.label[currentLocale]}
                    </p>
                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                      {sit.description[currentLocale]}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Service Categories ── */}
      <section className="py-16 bg-white dark:bg-[#070f1e]">
        <div className="container-main">
          <ScrollReveal className="text-center mb-10">
            <h2 className="section-heading">{tHome("browseCategoryTitle")}</h2>
            <p className="section-subheading">{tHome("browseCategorySub")}</p>
          </ScrollReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {getFeaturedCategories().map((cat, index) => {
              const bgClass =
                CATEGORY_BG[cat.id] ??
                "bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100";
              const iconClass = ICON_COLOR[cat.id] ?? "text-slate-600";
              const primaryLabel = cat.label[currentLocale];
              const secondaryLabel =
                currentLocale === "en" ? cat.label.kn : cat.label.en;

              return (
                <ScrollReveal
                  key={cat.id}
                  delay={getStaggerDelay(index, 85)}
                  className="h-full"
                >
                  <Link
                    href={`/services?category=${cat.id}`}
                    className={`group h-full flex flex-col items-start gap-3 p-4 sm:p-5 rounded-xl border transition-all duration-150 ${bgClass}`}
                  >
                    <span className={`${iconClass}`}>
                      <CategoryIcon name={cat.icon} className="w-6 h-6" />
                    </span>
                    <div>
                      <p className="font-semibold text-sm leading-snug">
                        {primaryLabel}
                      </p>
                      <p className="text-xs opacity-90 mt-0.5 hidden sm:block">
                        {secondaryLabel}
                      </p>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal delay={180} className="mt-8 text-center">
            <Link
              href="/services?showCategories=1"
              className="btn-secondary inline-flex items-center gap-2 text-sm"
            >
              <LayoutGrid className="w-4 h-4 text-teal-600" />
              {tHome("exploreAllCategories", { count: getAllCategories().length })}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Featured Services ── */}
      <section className="py-16 bg-slate-50 dark:bg-[#091324] border-y border-slate-200 dark:border-slate-800">
        <div className="container-main">
          <ScrollReveal className="flex items-end justify-between mb-10">
            <div>
              <h2 className="section-heading">{tHome("featuredTitle")}</h2>
              <p className="section-subheading">{tHome("featuredSub")}</p>
            </div>
            <Link
              href="/services"
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-teal-700 dark:text-teal-300 hover:text-teal-800 transition-colors"
            >
              {tCommon("viewAll")} <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredServices.map((service, index) => (
              <ScrollReveal
                key={service.id}
                delay={getStaggerDelay(index, 95)}
                className="h-full"
              >
                <ServiceCard service={service} className="h-full" />
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-6 sm:hidden">
            <Link
              href="/services"
              className="btn-secondary w-full justify-center"
            >
              {tCommon("viewAll")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-16 bg-white dark:bg-[#070f1e]">
        <div className="container-main">
          <ScrollReveal className="text-center mb-12">
            <h2 className="section-heading">{tHome("howItWorksTitle")}</h2>
            <p className="section-subheading">{tHome("howItWorksSub")}</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {howItWorks.map(({ step, icon: Icon, title, description }, index) => (
              <ScrollReveal
                key={step}
                delay={getStaggerDelay(index, 110)}
                className="flex flex-col items-center text-center gap-4"
              >
                <div className="relative">
                  <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-teal-50 dark:bg-teal-950/70 border border-teal-200 dark:border-teal-700">
                    <Icon className="w-6 h-6 text-teal-700 dark:text-teal-300" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center">
                    {step}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-950 dark:text-white text-base">
                    {title}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust section ── */}
      <section className="py-14 bg-[#0b192c]">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                {tHome("trustTitle")}
              </h2>
              <p className="text-slate-200 leading-relaxed mb-10">
                {tHome("trustSub")}
              </p>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
              {trustPoints.map(({ icon: Icon, title, desc }, index) => (
                <ScrollReveal
                  key={title}
                  delay={getStaggerDelay(index, 100)}
                  className="h-full"
                >
                  <div className="h-full flex flex-col gap-3 bg-white/10 border border-white/20 rounded-xl p-5">
                    <Icon className="w-5 h-5 text-teal-300" />
                    <h3 className="font-semibold text-white text-sm">{title}</h3>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
