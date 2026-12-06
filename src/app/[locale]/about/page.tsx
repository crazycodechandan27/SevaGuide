import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import {
  Shield,
  BookOpen,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Users,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getStaggerDelay } from "@/lib/utils";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return {
    title: t("badge"),
    description: t("heroSubheading"),
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tAbout = await getTranslations({ locale, namespace: "about" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  const principles = [
    {
      icon: Shield,
      title: tAbout("principle1Title"),
      description: tAbout("principle1Desc"),
    },
    {
      icon: CheckCircle2,
      title: tAbout("principle2Title"),
      description: tAbout("principle2Desc"),
    },
    {
      icon: BookOpen,
      title: tAbout("principle3Title"),
      description: tAbout("principle3Desc"),
    },
    {
      icon: ExternalLink,
      title: tAbout("principle4Title"),
      description: tAbout("principle4Desc"),
    },
  ];

  const whatWeDo = [
    tAbout("whatWeDo1"),
    tAbout("whatWeDo2"),
    tAbout("whatWeDo3"),
    tAbout("whatWeDo4"),
    tAbout("whatWeDo5"),
    tAbout("whatWeDo6"),
  ];

  const whatWeDont = [
    tAbout("whatWeDont1"),
    tAbout("whatWeDont2"),
    tAbout("whatWeDont3"),
    tAbout("whatWeDont4"),
    tAbout("whatWeDont5"),
    tAbout("whatWeDont6"),
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#070f1e]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0b192c] via-[#102a4c] to-[#0f3460] text-white py-16 md:py-20">
        <div className="container-main max-w-3xl">
          <span className="badge bg-teal-500/20 text-teal-200 border border-teal-400/40 mb-5">
            {tAbout("badge")}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-white">
            {tAbout("heroHeading")}
          </h1>
          <p className="text-slate-100 mt-4 leading-relaxed text-lg">
            {tAbout("heroSubheading")}
          </p>
          <div className="flex items-center gap-2 mt-5 text-sm text-amber-200 bg-amber-950/60 border border-amber-600/50 rounded-lg px-4 py-2.5">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 text-amber-300" />
            <span>{tAbout("alertNotGovt")}</span>
          </div>
        </div>
      </section>

      {/* Mission / Purpose */}
      <section className="py-14 border-b border-slate-200 dark:border-slate-800">
        <ScrollReveal className="container-main max-w-3xl">
          <h2 className="section-heading mb-4">{tAbout("purposeHeading")}</h2>
          <p className="text-slate-800 dark:text-slate-200 leading-relaxed text-base">
            {tAbout("purposeP1")}
          </p>
          <p className="text-slate-800 dark:text-slate-200 leading-relaxed text-base mt-4">
            {tAbout("purposeP2")}
          </p>
          <div className="flex items-center gap-2 mt-6 text-sm text-teal-800 dark:text-teal-300 font-semibold">
            <MapPin className="w-4 h-4 text-teal-700 dark:text-teal-300" />
            <span>{tAbout("purposeFocus")}</span>
          </div>
        </ScrollReveal>
      </section>

      {/* Principles */}
      <section
        className="py-14 bg-[#f8fafc] dark:bg-[#091324] border-b border-slate-200 dark:border-slate-800"
        id="how-it-works"
      >
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            <ScrollReveal>
              <h2 className="section-heading mb-2">
                {tAbout("principlesHeading")}
              </h2>
              <p className="text-slate-700 dark:text-slate-300 mb-10">
                {tAbout("principlesSubheading")}
              </p>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {principles.map(({ icon: Icon, title, description }, index) => (
                <ScrollReveal
                  key={title}
                  delay={getStaggerDelay(index, 95)}
                  className="h-full"
                >
                  <div className="h-full bg-white dark:bg-[#0f1d32] rounded-xl border border-slate-300/80 dark:border-slate-700 shadow-sm p-5 flex flex-col gap-3">
                    <div className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-950/70 border border-teal-300 dark:border-teal-700 flex items-center justify-center">
                      <Icon className="w-4.5 h-4.5 text-teal-700 dark:text-teal-300" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-950 dark:text-white text-sm">
                        {title}
                      </h3>
                      <p className="text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                        {description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What we do / don't do */}
      <section className="py-14 border-b border-slate-100 dark:border-slate-800">
        <div className="container-main max-w-3xl">
          <ScrollReveal>
            <h2 className="section-heading mb-8">{tAbout("scopeHeading")}</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <ScrollReveal delay={60}>
              <div>
                <h3 className="text-sm font-semibold text-green-700 dark:text-emerald-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> {tAbout("whatWeDoTitle")}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {whatWeDo.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={140}>
              <div>
                <h3 className="text-sm font-semibold text-rose-700 dark:text-rose-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> {tAbout("whatWeDontTitle")}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {whatWeDont.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-400 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section
        className="py-14 bg-amber-50 dark:bg-amber-950/50 border-y border-amber-300 dark:border-amber-700/60"
        id="disclaimer"
      >
        <ScrollReveal className="container-main max-w-3xl">
          <div className="flex items-start gap-3 mb-5">
            <AlertTriangle className="w-6 h-6 text-amber-700 dark:text-amber-300 flex-shrink-0 mt-0.5" />
            <h2 className="text-xl font-bold text-amber-950 dark:text-amber-100">
              {tAbout("disclaimerTitle")}
            </h2>
          </div>
          <div className="prose prose-sm prose-amber max-w-none text-amber-950 dark:text-amber-100">
            <p className="leading-relaxed">{tAbout("disclaimerP1")}</p>
            <p className="leading-relaxed mt-3">{tAbout("disclaimerP2")}</p>
            <p className="leading-relaxed mt-3">{tAbout("disclaimerP3")}</p>
            <p className="leading-relaxed mt-3">{tAbout("disclaimerP4")}</p>
          </div>
        </ScrollReveal>
      </section>

      {/* CTA */}
      <section className="py-14">
        <ScrollReveal className="container-main max-w-2xl text-center">
          <Users className="w-10 h-10 text-teal-700 dark:text-teal-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-950 dark:text-white mb-3">
            {tAbout("ctaTitle")}
          </h2>
          <p className="text-slate-700 dark:text-slate-300 mb-7">{tAbout("ctaSub")}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/services" className="btn-primary">
              {tCommon("browseServices")} <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/" className="btn-secondary">
              {tCommon("backToHome")}
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
