import Image from "next/image";
import { useTranslations } from "next-intl";
import { ExternalLink, AlertTriangle } from "lucide-react";
import { Link } from "@/i18n/routing";

export function Footer() {
  const tCommon = useTranslations("common");
  const tFooter = useTranslations("footer");

  const footerGroups = [
    {
      heading: tFooter("services"),
      links: [
        { label: tFooter("browseAllServices"), href: "/services" },
        { label: tFooter("identity"), href: "/services?category=identity" },
        { label: tFooter("landRevenue"), href: "/services?category=land-revenue" },
        { label: tFooter("socialWelfare"), href: "/services?category=social-welfare" },
        { label: tFooter("agriculture"), href: "/services?category=agriculture" },
      ],
    },
    {
      heading: tFooter("platform"),
      links: [
        { label: tFooter("about"), href: "/about" },
        { label: tFooter("howItWorks"), href: "/about#how-it-works" },
        { label: tFooter("disclaimer"), href: "/about#disclaimer" },
      ],
    },
    {
      heading: tFooter("officialPortals"),
      links: [
        {
          label: tFooter("sevaSindhu"),
          href: "https://sevasindhu.karnataka.gov.in",
          external: true,
        },
        {
          label: tFooter("nadakacheri"),
          href: "https://nadakacheri.karnataka.gov.in",
          external: true,
        },
        {
          label: tFooter("bhoomi"),
          href: "https://bhoomi.karnataka.gov.in",
          external: true,
        },
      ],
    },
  ];

  return (
    <footer className="bg-[#0b192c] text-slate-100">
      {/* Disclaimer banner */}
      <div className="bg-amber-950/80 border-b border-amber-700/60">
        <div className="container-main py-3.5 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-amber-100 leading-relaxed">
            {tCommon("independentNotice")}
          </p>
        </div>
      </div>

      <div className="container-main py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
              <Image
                src="/logo.png"
                alt="SevaGuide logo"
                width={36}
                height={36}
                className="w-9 h-9 rounded-xl shadow-sm ring-1 ring-teal-500/35 shrink-0"
              />
              <span className="font-bold text-white text-base">
                Seva<span className="text-teal-300">Guide</span>
              </span>
            </Link>
            <p className="text-sm text-slate-200 leading-relaxed max-w-xs">
              {tFooter("brandDescription")}
            </p>
            <p className="text-xs text-teal-300 mt-4 font-kannada font-medium">
              {tFooter("kannadaTagline")}
            </p>
          </div>

          {/* Nav columns */}
          {footerGroups.map((group) => (
            <div key={group.heading}>
              <h3 className="text-xs font-bold text-teal-300 uppercase tracking-wider mb-4">
                {group.heading}
              </h3>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-slate-200 hover:text-teal-300 transition-colors inline-flex items-center gap-1"
                      >
                        {link.label}
                        <ExternalLink className="w-3 h-3 opacity-80" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-slate-200 hover:text-teal-300 transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-slate-700/70 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-xs text-slate-300">
            {tCommon("copyright", { year: new Date().getFullYear() })}
          </p>
          <p className="text-xs text-slate-300">
            {tCommon("accuracyNotice")}
          </p>
        </div>
      </div>
    </footer>
  );
}
