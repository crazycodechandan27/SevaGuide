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
    <div className="bg-white rounded-xl border border-slate-300/80 shadow-sm p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-950">
          <FileText className="w-5 h-5 text-teal-700" />
          {tDetail("requiredDocuments")}
        </h2>

        <div className="flex items-center gap-3 no-print">
          <span className="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-full">
            {tDetail("checklistProgress", {
              checked: checkedCount,
              total: totalCount,
            })}
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-teal-800 bg-slate-100 hover:bg-teal-50 border border-slate-300 hover:border-teal-300 px-3 py-1.5 rounded-lg transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            {tDetail("printChecklist")}
          </button>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 mb-4 no-print">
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
                    ? "bg-teal-50/70 border-teal-400"
                    : "bg-slate-50/60 border-slate-200 hover:border-teal-300 hover:bg-white"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors",
                    isChecked
                      ? "bg-teal-700 border-teal-700 text-white"
                      : "bg-white border-slate-400 text-transparent"
                  )}
                >
                  <Check className="w-4 h-4" strokeWidth={2.5} />
                </span>
                <div className="flex-1">
                  <p
                    className={cn(
                      "text-sm font-semibold transition-colors",
                      isChecked ? "text-teal-950 line-through" : "text-slate-900"
                    )}
                  >
                    {i + 1}. {doc.name[locale]}
                  </p>
                  {doc.notes && (
                    <p className="text-xs sm:text-sm text-slate-700 mt-0.5">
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
