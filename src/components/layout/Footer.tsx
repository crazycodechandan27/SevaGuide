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
    <footer className="bg-slate-900 text-slate-300">
      {/* Disclaimer banner */}
      <div className="bg-amber-900/40 border-b border-amber-800/40">
        <div className="container-main py-3 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-amber-200/90 leading-relaxed">
            {tCommon("independentNotice")}
          </p>
        </div>
      </div>

      <div className="container-main py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <span className="flex items-center justify-center w-7 h-7 rounded-md bg-teal-600 text-white font-bold text-xs">
                SG
              </span>
              <span className="font-bold text-white text-base">
                Seva<span className="text-teal-400">Guide</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              {tFooter("brandDescription")}
            </p>
            <p className="text-xs text-slate-500 mt-4 font-kannada">
              {tFooter("kannadaTagline")}
            </p>
          </div>

          {/* Nav columns */}
          {footerGroups.map((group) => (
            <div key={group.heading}>
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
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
                        className="text-sm text-slate-400 hover:text-teal-400 transition-colors inline-flex items-center gap-1"
                      >
                        {link.label}
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-slate-400 hover:text-teal-400 transition-colors"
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

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-xs text-slate-500">
            {tCommon("copyright", { year: new Date().getFullYear() })}
          </p>
          <p className="text-xs text-slate-600">
            {tCommon("accuracyNotice")}
          </p>
        </div>
      </div>
    </footer>
  );
}
