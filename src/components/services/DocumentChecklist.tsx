"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { FileText, Printer, Check } from "lucide-react";
import type { ServiceDocument } from "@/types/service";
import { cn } from "@/lib/utils";

interface DocumentChecklistProps {
  documents: ServiceDocument[];
}

export function DocumentChecklist({ documents }: DocumentChecklistProps) {
  const locale = useLocale() as "en" | "kn";
  const tDetail = useTranslations("serviceDetail");
  const [checkedIndices, setCheckedIndices] = useState<number[]>([]);

  const toggleDoc = (idx: number) => {
    setCheckedIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const checkedCount = checkedIndices.length;
  const totalCount = documents.length;

  return (
    <div className="bg-white dark:bg-[#0f1d32] rounded-xl border border-slate-300/80 dark:border-slate-700 shadow-sm p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-950 dark:text-white">
          <FileText className="w-5 h-5 text-teal-700 dark:text-teal-300" />
          {tDetail("requiredDocuments")}
        </h2>

        <div className="flex items-center gap-3 no-print">
          <span className="text-xs font-semibold text-teal-800 dark:text-teal-200 bg-teal-50 dark:bg-teal-950/70 border border-teal-200 dark:border-teal-700 px-2.5 py-1 rounded-full">
            {tDetail("checklistProgress", {
              checked: checkedCount,
              total: totalCount,
            })}
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:text-teal-800 dark:hover:text-teal-300 bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950/60 border border-slate-300 dark:border-slate-600 hover:border-teal-300 px-3 py-1.5 rounded-lg transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            {tDetail("printChecklist")}
          </button>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-4 no-print">
        {tDetail("checklistHint")}
      </p>

      <ul className="flex flex-col gap-2.5">
        {documents.map((doc, i) => {
          const isChecked = checkedIndices.includes(i);
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => toggleDoc(i)}
                aria-pressed={isChecked}
                className={cn(
                  "w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all",
                  isChecked
                    ? "bg-teal-50/70 dark:bg-teal-950/50 border-teal-400 dark:border-teal-600"
                    : "bg-slate-50/60 dark:bg-[#0b192c] border-slate-200 dark:border-slate-700 hover:border-teal-300 dark:hover:border-teal-500 hover:bg-white dark:hover:bg-slate-800/60"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors",
                    isChecked
                      ? "bg-teal-700 border-teal-700 text-white"
                      : "bg-white dark:bg-[#0f1d32] border-slate-400 dark:border-slate-500 text-transparent"
                  )}
                >
                  <Check className="w-4 h-4" strokeWidth={2.5} />
                </span>
                <div className="flex-1">
                  <p
                    className={cn(
                      "text-sm font-semibold transition-colors",
                      isChecked
                        ? "text-teal-950 dark:text-teal-200 line-through"
                        : "text-slate-900 dark:text-slate-100"
                    )}
                  >
                    {i + 1}. {doc.name[locale]}
                  </p>
                  {doc.notes && (
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-0.5">
                      {doc.notes[locale]}
                    </p>
                  )}
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
