"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Eye, X } from "lucide-react";

interface BrandLogoProps {
  size?: number;
  priority?: boolean;
  className?: string;
}

export function BrandLogo({
  size = 36,
  priority = false,
  className = "w-9 h-9 rounded-xl shadow-sm ring-1 ring-slate-200 dark:ring-teal-500/35 shrink-0",
}: BrandLogoProps) {
  const tCommon = useTranslations("common");
  const [menuPos, setMenuPos] = useState<{ x: number; y: number } | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuPos && !previewOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuPos(null);
        setPreviewOpen(false);
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      if (
        menuPos &&
        menuRef.current &&
        !menuRef.current.contains(e.target as Node)
      ) {
        setMenuPos(null);
      }
    };

    const onScroll = () => {
      if (menuPos) setMenuPos(null);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [menuPos, previewOpen]);

  const handleContextMenu = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const menuWidth = 168;
    const menuHeight = 52;
    const clampedX = Math.min(e.clientX, window.innerWidth - menuWidth - 12);
    const clampedY = Math.min(e.clientY, window.innerHeight - menuHeight - 12);

    setMenuPos({
      x: Math.max(12, clampedX),
      y: Math.max(12, clampedY),
    });
  };

  return (
    <>
      <span
        onContextMenu={handleContextMenu}
        className="inline-flex items-center shrink-0"
      >
        <Image
          src="/logo.png"
          alt={`${tCommon("appName")} logo`}
          width={size}
          height={size}
          priority={priority}
          className={className}
        />
      </span>

      {/* Custom Right-Click Context Menu */}
      {menuPos &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            style={{ top: menuPos.y, left: menuPos.x }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            role="menu"
            className="fixed z-[90] w-40 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0f1d32] shadow-xl py-1 animate-in fade-in zoom-in-95 duration-100"
          >
            <button
              type="button"
              role="menuitem"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setMenuPos(null);
                setPreviewOpen(true);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-teal-50 dark:hover:bg-teal-950/60 hover:text-teal-700 dark:hover:text-teal-300 transition-colors text-left cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
              <span>{tCommon("viewLogo")}</span>
            </button>
          </div>,
          document.body
        )}

      {/* Full-Size Logo Preview Lightbox */}
      {previewOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setPreviewOpen(false);
            }}
            role="dialog"
            aria-modal="true"
            aria-label={tCommon("logoPreviewTitle")}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0f1d32] shadow-2xl p-6 text-center"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setPreviewOpen(false);
                }}
                aria-label={tCommon("close")}
                className="absolute top-3.5 right-3.5 p-1.5 rounded-lg text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mx-auto w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden shadow-xl ring-1 ring-slate-200 dark:ring-teal-500/35 my-2">
                <Image
                  src="/logo.png"
                  alt={tCommon("logoPreviewTitle")}
                  width={256}
                  height={256}
                  className="w-full h-full object-contain"
                />
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-950 dark:text-white tracking-tight">
                Seva<span className="text-teal-700 dark:text-teal-300">Guide</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {tCommon("tagline")}
              </p>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
