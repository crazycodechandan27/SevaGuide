"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Search, X, SlidersHorizontal, LayoutGrid, ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import {
  getAllCategories,
  getCategoryById,
  getFeaturedCategories,
  searchCategories,
} from "@/data/categories";
import { getLifeSituationById } from "@/data/life-situations";
import { ServiceCard } from "@/components/services/ServiceCard";
import { CategoryExplorerModal } from "@/components/services/CategoryExplorerModal";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getStaggerDelay } from "@/lib/utils";
import type { GovernmentService } from "@/types/service";
import { cn } from "@/lib/utils";

interface ServicesClientProps {
  initialServices?: GovernmentService[];
}

function filterServiceList(
  list: GovernmentService[],
  query: string,
  catId: string
): GovernmentService[] {
  const q = query.toLowerCase().trim();
  return list.filter((s) => {
    if (catId !== "all" && s.category !== catId) return false;
    if (!q) return true;
    const cat = getCategoryById(s.category);
    return (
      s.title.en.toLowerCase().includes(q) ||
      s.title.kn.toLowerCase().includes(q) ||
      s.shortDescription.en.toLowerCase().includes(q) ||
      s.shortDescription.kn.toLowerCase().includes(q) ||
      s.fullDescription.en.toLowerCase().includes(q) ||
      s.fullDescription.kn.toLowerCase().includes(q) ||
      s.officialPortalName.en.toLowerCase().includes(q) ||
      s.officialPortalName.kn.toLowerCase().includes(q) ||
      s.source.name.en.toLowerCase().includes(q) ||
      s.source.name.kn.toLowerCase().includes(q) ||
      s.tags.en.some((t) => t.toLowerCase().includes(q)) ||
      s.tags.kn.some((t) => t.toLowerCase().includes(q)) ||
      s.category.toLowerCase().includes(q) ||
      (cat?.label.en.toLowerCase().includes(q) ?? false) ||
      (cat?.label.kn.toLowerCase().includes(q) ?? false) ||
      (cat?.department?.en.toLowerCase().includes(q) ?? false) ||
      (cat?.department?.kn.toLowerCase().includes(q) ?? false)
    );
  });
}

export function ServicesClient({
  initialServices = SERVICES,
}: ServicesClientProps) {
  const searchParams = useSearchParams();
  const locale = useLocale() as "en" | "kn";
  const t = useTranslations("services");

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get("category") ?? "all"
  );
  const [activeSituation, setActiveSituation] = useState(
    searchParams.get("situation") ?? ""
  );
  const [results, setResults] = useState<GovernmentService[]>(initialServices);
  const [isExplorerOpen, setIsExplorerOpen] = useState(
    searchParams.get("showCategories") === "1"
  );

  const featuredCategories = getFeaturedCategories();
  const allCategoriesCount = getAllCategories().length;
  const activeCategoryMeta = getCategoryById(activeCategory);
  const activeSituationMeta = activeSituation
    ? getLifeSituationById(activeSituation)
    : undefined;

  // If the user selected a non-featured category, include it in the visible chip bar
  const visibleChips =
    activeCategoryMeta && !activeCategoryMeta.isFeatured
      ? [...featuredCategories, activeCategoryMeta]
      : featuredCategories;

  // Matching departments/categories when searching across All Categories
  const matchingCategories =
    query.trim() !== "" && activeCategory === "all"
      ? searchCategories(query)
      : [];

  const applyFilters = useCallback(
    (q: string, cat: string, sitId: string) => {
      let filtered = filterServiceList(initialServices, q, cat);
      if (sitId) {
        const sit = getLifeSituationById(sitId);
        if (sit) {
          filtered = filtered.filter((s) => sit.serviceSlugs.includes(s.slug));
        }
      }
      setResults(filtered);
    },
    [initialServices]
  );

  useEffect(() => {
    applyFilters(query, activeCategory, activeSituation);
  }, [query, activeCategory, activeSituation, applyFilters]);

  // Sync URL query params instantaneously without triggering Next.js router navigation
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (activeCategory !== "all") params.set("category", activeCategory);
    if (activeSituation) params.set("situation", activeSituation);
    const qs = params.toString();
    const target = qs
      ? `${window.location.pathname}?${qs}`
      : window.location.pathname;
    const current = `${window.location.pathname}${window.location.search}`;
    if (target !== current) {
      window.history.replaceState(null, "", target);
    }
  }, [query, activeCategory, activeSituation]);

  const clearSearch = () => {
    setQuery("");
    setActiveCategory("all");
    setActiveSituation("");
  };

  const handleSelectMatchedCategory = (categoryId: string) => {
    setQuery("");
    setActiveSituation("");
    setActiveCategory(categoryId);
  };

  const hasFilters =
    query.trim() !== "" || activeCategory !== "all" || activeSituation !== "";

  return (
    <div>
      {/* Search & filter bar */}
      <div className="bg-white dark:bg-[#0b192c] border-b border-slate-200 dark:border-slate-800 sticky top-16 z-30 transition-colors">
        <div className="container-main py-4 flex flex-col gap-3">
          {/* Search input */}
          <div className="relative max-w-xl">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-600 dark:text-slate-300" />
            <input
              type="text"
              enterKeyHint="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="w-full pl-10 pr-10 py-2.5 text-sm text-slate-950 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 bg-slate-50 dark:bg-[#0f1d32] border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 dark:focus:ring-teal-400 focus:bg-white dark:focus:bg-[#132440] transition-all"
              aria-label={t("searchPlaceholder")}
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
                aria-label={t("clear")}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Featured Category filters + View All Categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setActiveCategory("all")}
              className={cn(
                "flex-shrink-0 text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-all",
                activeCategory === "all"
                  ? "bg-[#0b192c] dark:bg-teal-600 text-white border-[#0b192c] dark:border-teal-600"
                  : "bg-white dark:bg-[#0f1d32] text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              )}
            >
              {t("allCategories")}
            </button>

            {visibleChips.map((cat) => (
              <button
                key={cat.id}
                onClick={() =>
                  setActiveCategory(activeCategory === cat.id ? "all" : cat.id)
                }
                className={cn(
                  "flex-shrink-0 text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-all whitespace-nowrap",
                  activeCategory === cat.id
                    ? "bg-teal-700 text-white border-teal-700 shadow-xs"
                    : "bg-white dark:bg-[#0f1d32] text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-teal-500 hover:bg-teal-50/40 dark:hover:bg-slate-800"
                )}
              >
                {cat.label[locale]}
              </button>
            ))}

            <button
              onClick={() => setIsExplorerOpen(true)}
              className="flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-teal-300 dark:border-teal-700 bg-teal-50 dark:bg-teal-950/70 text-teal-800 dark:text-teal-200 hover:bg-teal-100 dark:hover:bg-teal-900/70 transition-all whitespace-nowrap"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              {t("viewAllCategories", { count: allCategoriesCount })}
            </button>

            {activeSituationMeta && (
              <span className="flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-950 dark:text-amber-100 border border-amber-300 dark:border-amber-700">
                {t("situationFilterLabel", {
                  situation: activeSituationMeta.label[locale],
                })}
                <button
                  type="button"
                  onClick={() => setActiveSituation("")}
                  className="text-amber-800 dark:text-amber-200 hover:text-amber-950 dark:hover:text-white"
                  aria-label={t("clear")}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {hasFilters && (
              <button
                onClick={clearSearch}
                className="flex-shrink-0 flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:text-rose-800 px-2 py-1.5 ml-1"
              >
                <X className="w-3.5 h-3.5" /> {t("clear")}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container-main py-8 space-y-8">
        {/* Matching Departments & Categories when searching */}
        {matchingCategories.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
              {t("matchingCategories")} ({matchingCategories.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {matchingCategories.map((cat, index) => (
                <ScrollReveal
                  key={cat.id}
                  delay={getStaggerDelay(index, 85)}
                  className="h-full"
                >
                  <button
                    onClick={() => handleSelectMatchedCategory(cat.id)}
                    className="group w-full h-full flex items-start gap-3.5 p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0f1d32] hover:border-teal-500 hover:shadow-sm text-left transition-all"
                  >
                    <span className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-700 flex items-center justify-center flex-shrink-0">
                      <CategoryIcon name={cat.icon} className="w-4.5 h-4.5" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-sm text-slate-950 dark:text-white group-hover:text-teal-800 dark:group-hover:text-teal-300 truncate">
                          {cat.label[locale]}
                        </p>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300 group-hover:text-teal-700 dark:group-hover:text-teal-300 flex-shrink-0 transition-transform group-hover:translate-x-0.5" />
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                        {cat.description[locale]}
                      </p>
                      <span className="inline-block mt-2 text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600">
                        {cat.kind === "department"
                          ? t("departmentLabel")
                          : t("categoryLabel")}
                      </span>
                    </div>
                  </button>
                </ScrollReveal>
              ))}
            </div>
          </div>
        )}

        {/* Services count & grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {results.length === 0 ? (
                t("noServicesFound")
              ) : (
                <span>
                  {t("servicesFound", { count: results.length })}
                  {hasFilters && (
                    <span className="text-slate-600 dark:text-slate-300">
                      {" "}
                      {query ? t("forQuery", { query }) : ""}
                      {activeCategory !== "all" && activeCategoryMeta
                        ? ` ${t("inCategory", {
                            category: activeCategoryMeta.label[locale],
                          })}`
                        : ""}
                    </span>
                  )}
                </span>
              )}
            </p>
            <SlidersHorizontal className="w-4 h-4 text-slate-600 dark:text-slate-300" />
          </div>

          {results.length === 0 && matchingCategories.length === 0 ? (
            <EmptyState query={query} onClear={clearSearch} />
          ) : results.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.map((service, index) => (
                <ScrollReveal
                  key={service.id}
                  delay={getStaggerDelay(index % 3, 90)}
                  className="h-full"
                >
                  <ServiceCard service={service} className="h-full" />
                </ScrollReveal>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* Category Explorer Modal */}
      <CategoryExplorerModal
        open={isExplorerOpen}
        activeCategory={activeCategory}
        onSelectCategory={(catId) => setActiveCategory(catId)}
        onClose={() => setIsExplorerOpen(false)}
      />
    </div>
  );
}

function EmptyState({
  query,
  onClear,
}: {
  query: string;
  onClear: () => void;
}) {
  const t = useTranslations("services");

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
      <div className="w-16 h-16 rounded-2xl bg-slate-200/80 dark:bg-slate-800 flex items-center justify-center">
        <Search className="w-7 h-7 text-slate-700 dark:text-slate-200" />
      </div>
      <div>
        <h3 className="font-semibold text-slate-950 dark:text-white text-lg">
          {query ? t("noServicesFoundFor", { query }) : t("noServicesFound")}
        </h3>
        <p className="text-slate-700 dark:text-slate-300 text-sm mt-1 max-w-xs">
          {t("emptyHint")}
        </p>
      </div>
      <button onClick={onClear} className="btn-secondary text-sm">
        {t("clearFilters")}
      </button>
    </div>
  );
}
