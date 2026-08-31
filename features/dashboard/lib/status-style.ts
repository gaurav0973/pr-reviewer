import { cn } from "@/lib/utils";

/** Background, border, and text colors for inline status badges. */
export const statusBadgeClass = {
  success:
    "border-green-500/40 bg-green-500/10 text-green-400 font-mono text-[10px] uppercase tracking-wider",
  warning:
    "border-amber-500/40 bg-amber-500/10 text-amber-400 font-mono text-[10px] uppercase tracking-wider",
  danger:
    "border-red-500/40 bg-red-500/10 text-red-400 font-mono text-[10px] uppercase tracking-wider",
  info:
    "border-accent/40 bg-accent/10 text-accent font-mono text-[10px] uppercase tracking-wider",
  neutral:
    "border-border bg-[#141414] text-muted-foreground font-mono text-[10px] uppercase tracking-wider",
} as const;

/** Button variants for primary actions like "Install" or "Disconnect". */
export const statusButtonClass = {
  success:
    "bg-accent text-accent-foreground border-accent hover:bg-white hover:text-black font-semibold uppercase tracking-wider text-xs rounded-none",
  danger:
    "border-destructive/40 bg-destructive/10 text-destructive hover:bg-destructive hover:text-white font-semibold uppercase tracking-wider text-xs rounded-none",
  warning:
    "border-amber-500/50 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 font-semibold uppercase tracking-wider text-xs rounded-none",
} as const;

/**
 * Builds a complete className string for a small status badge pill.
 *
 * @param tone - Semantic color from `statusBadgeClass` keys.
 * @param className - Optional extra classes (e.g. `gap-1` when an icon is inside).
 * @returns A merged Tailwind class string ready for a `<span>`.
 */
export function statusBadge(
  tone: keyof typeof statusBadgeClass,
  className?: string,
) {
  return cn(
    "inline-flex items-center rounded-none border px-2 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider",
    statusBadgeClass[tone],
    className,
  );
}

