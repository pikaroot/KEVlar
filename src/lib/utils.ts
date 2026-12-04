/** Tiny classnames joiner (no external dependency). */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

import { CvssSeverity } from "@/types/vulnerability";

/** Tailwind classes for the severity badge, tuned for both Light and Dark themes. */
export function severityClasses(severity: CvssSeverity): string {
  switch (severity) {
    case "CRITICAL":
      return "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/30";
    case "HIGH":
      return "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/30";
    case "MEDIUM":
      return "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/30";
    case "LOW":
      return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/30";
    default:
      return "bg-slate-100 text-slate-600 border-slate-200 dark:bg-zinc-500/10 dark:text-zinc-400 dark:border-zinc-500/30";
  }
}

/** Accent ring color used for the card's left edge. */
export function severityAccent(severity: CvssSeverity): string {
  switch (severity) {
    case "CRITICAL":
      return "before:bg-red-500";
    case "HIGH":
      return "before:bg-orange-500";
    case "MEDIUM":
      return "before:bg-amber-500";
    case "LOW":
      return "before:bg-blue-500";
    default:
      return "before:bg-slate-400 dark:before:bg-zinc-600";
  }
}

/** Format an ISO date string to a short, stable, locale-independent label. */
export function formatDate(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
