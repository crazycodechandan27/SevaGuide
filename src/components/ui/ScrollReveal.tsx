"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in ms for staggered sibling cards (recommended: 80-120ms increments) */
  delay?: number;
  /** Transition duration in ms (recommended: 500-700ms) */
  duration?: number;
  /** Viewport intersection ratio before revealing (default 0.15 = 15%) */
  threshold?: number;
}

/**
 * Lightweight IntersectionObserver + GPU-composited CSS fade-up entrance wrapper.
 * Triggers once when entering the viewport, respects prefers-reduced-motion,
 * and falls back safely for print and tall mobile containers.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  duration = 600,
  threshold = 0.15,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    // Use a gentle effective threshold if element is taller than the viewport (e.g. mobile checklist)
    const effectiveThreshold =
      rect.height > window.innerHeight * 0.75
        ? Math.min(threshold, 0.06)
        : threshold;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: effectiveThreshold,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: visible ? `${delay}ms` : "0ms",
      }}
      className={cn(
        "scroll-reveal",
        visible && "scroll-reveal-visible",
        className
      )}
    >
      {children}
    </div>
  );
}
