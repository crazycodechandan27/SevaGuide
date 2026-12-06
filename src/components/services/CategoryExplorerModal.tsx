"use client";

import { useState, useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Search, X, Check, LayoutGrid } from "lucide-react";
import {
  CATEGORY_GROUPS,
  searchCategories,
} from "@/data/categories";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { cn } from "@/lib/utils";

interface CategoryExplorerModalProps {
  open: boolean;
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
  onClose: () => void;
}

export function CategoryExplorerModal({
  open,
  activeCategory,
  onSelectCategory,
  onClose,
}: CategoryExplorerModalProps) {
  const locale = useLocale() as "en" | "kn";
  const t = useTranslations("services");
  const [catQuery, setCatQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setCatQuery("");
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    // Focus search input after mount
    const timer = setTimeout(() => inputRef.current?.focus(), 50);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      clearTimeout(timer);
    };
  }, [open, onClose]);

  if (!open) return null;

  const filtered = searchCategories(catQuery);
  const isSearching = catQuery.trim().length > 0;

  const handlePick = (id: string) => {
    onSelectCategory(id);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-modal-title"
    >
      <div
        className="bg-white dark:bg-[#0f1d32] rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-700 flex items-start justify-between gap-4 bg-white dark:bg-[#0b192c]">
          <div>
            <h2
              id="category-modal-title"
              className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white"
            >
              {t("categoryModalTitle")}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1">
              {t("categoryModalSubtitle")}
            </p>
          </div>
          <button
            onClick={onClose}
            className="btn-ghost p-2 -mr-2 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
            aria-label={t("closeModal")}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar inside Modal */}
        <div className="px-6 py-3.5 bg-slate-100/70 dark:bg-[#0b192c]/70 border-b border-slate-200 dark:border-slate-700">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 dark:text-slate-300" />
            <input
              ref={inputRef}
              type="text"
              enterKeyHint="search"
              value={catQuery}
              onChange={(e) => setCatQuery(e.target.value)}
              placeholder={t("searchCategoriesPlaceholder")}
              className="w-full pl-10 pr-10 py-2.5 text-sm text-slate-950 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 bg-white dark:bg-[#0f1d32] border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 dark:focus:ring-teal-400 transition-all"
              aria-label={t("searchCategoriesPlaceholder")}
            />
            {catQuery && (
              <button
                onClick={() => setCatQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
                aria-label={t("clear")}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Category Grid */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* "All Categories" quick reset */}
          {!isSearching && (
            <button
              onClick={() => handlePick("all")}
              className={cn(
                "w-full flex items-center justify-between gap-3 p-3.5 rounded-xl border text-left transition-all",
                activeCategory === "all"
                  ? "bg-[#0b192c] dark:bg-teal-700 text-white border-[#0b192c] dark:border-teal-600 shadow-sm"
                  : "bg-slate-50 dark:bg-[#0b192c] text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-700 hover:border-teal-500 hover:bg-teal-50/40 dark:hover:bg-slate-800"
              )}
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0",
                    activeCategory === "all"
                      ? "bg-white/15 text-white"
                      : "bg-white dark:bg-[#0f1d32] border border-slate-300 dark:border-slate-600 text-teal-700 dark:text-teal-300"
                  )}
                >
                  <LayoutGrid className="w-4.5 h-4.5" />
                </span>
                <div>
                  <p className="font-semibold text-sm">{t("allCategories")}</p>
                  <p
                    className={cn(
                      "text-xs",
                      activeCategory === "all" ? "text-slate-200" : "text-slate-700 dark:text-slate-300"
                    )}
                  >
                    {t("allCategoriesDesc")}
                  </p>
                </div>
              </div>
              {activeCategory === "all" && <Check className="w-4 h-4 flex-shrink-0" />}
            </button>
          )}

          {filtered.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t("noCategoriesFound")}</p>
            </div>
          ) : isSearching ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filtered.map((cat) => (
                <CategoryOptionCard
                  key={cat.id}
                  category={cat}
                  locale={locale}
                  isActive={activeCategory === cat.id}
                  kindLabel={
                    cat.kind === "department"
                      ? t("departmentLabel")
                      : t("categoryLabel")
                  }
                  onSelect={() => handlePick(cat.id)}
                />
              ))}
            </div>
          ) : (
            CATEGORY_GROUPS.map((group) => {
              const items = filtered.filter((c) => c.group === group.id);
              if (items.length === 0) return null;

              return (
                <div key={group.id}>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
                    {group.label[locale]}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {items.map((cat) => (
                      <CategoryOptionCard
                        key={cat.id}
                        category={cat}
                        locale={locale}
                        isActive={activeCategory === cat.id}
                        kindLabel={
                          cat.kind === "department"
                            ? t("departmentLabel")
                            : t("categoryLabel")
                        }
                        onSelect={() => handlePick(cat.id)}
                      />
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

function CategoryOptionCard({
  category,
  locale,
  isActive,
  kindLabel,
  onSelect,
}: {
  category: ReturnType<typeof searchCategories>[number];
  locale: "en" | "kn";
  isActive: boolean;
  kindLabel: string;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        "group flex items-start gap-3.5 p-3.5 rounded-xl border text-left transition-all",
        isActive
          ? "bg-teal-50 dark:bg-teal-950/60 border-teal-600 dark:border-teal-400 ring-1 ring-teal-600 dark:ring-teal-400"
          : "bg-white dark:bg-[#0b192c] border-slate-300 dark:border-slate-700 hover:border-teal-500 hover:bg-slate-50 dark:hover:bg-slate-800/70"
      )}
    >
      <span
        className={cn(
          "w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors",
          isActive
            ? "bg-teal-700 text-white"
            : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-teal-300 group-hover:bg-teal-50 dark:group-hover:bg-teal-950 group-hover:text-teal-800"
        )}
      >
        <CategoryIcon name={category.icon} className="w-4.5 h-4.5" />
      </span>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p
            className={cn(
              "font-semibold text-sm leading-snug truncate",
              isActive ? "text-teal-950 dark:text-teal-200" : "text-slate-950 dark:text-white"
            )}
          >
            {category.label[locale]}
          </p>
          {isActive && <Check className="w-4 h-4 text-teal-700 dark:text-teal-300 flex-shrink-0" />}
        </div>
        <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed">
          {category.description[locale]}
        </p>
        <span
          className={cn(
            "inline-block mt-2 text-[10px] font-semibold px-2 py-0.5 rounded-full border",
            category.kind === "department"
              ? "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600"
              : "bg-teal-50 dark:bg-teal-950/70 text-teal-800 dark:text-teal-200 border-teal-300 dark:border-teal-700"
          )}
        >
          {kindLabel}
        </span>
      </div>
    </button>
  );
}
