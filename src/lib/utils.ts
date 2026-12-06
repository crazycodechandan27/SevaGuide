import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(isoString: string, locale: "en" | "kn" = "en"): string {
  const date = new Date(isoString);
  const intlLocale = locale === "kn" ? "kn-IN" : "en-IN";
  return date.toLocaleDateString(intlLocale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

/**
 * Computes bounded stagger delay in milliseconds for scroll-reveal sibling cards
 * so large grids remain crisp without excessive cumulative delay.
 */
export function getStaggerDelay(
  index: number,
  stepMs = 90,
  maxSteps = 7
): number {
  return Math.min(Math.max(index, 0), maxSteps) * stepMs;
}
