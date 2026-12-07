import { cn } from "@/lib/utils";

/** The mark: a prism splitting one ray. The only place orange is drawn solid. */
export function PrismIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <polygon points="16,3 30,28 2,28" strokeWidth="2" strokeLinejoin="round" />
      <line x1="2" y1="19" x2="11" y2="19" strokeWidth="1.5" />
      <path d="M11 19 21 17 30 13" className="stroke-brand" strokeWidth="2" />
      <line x1="21" y1="17" x2="30" y2="18" strokeWidth="1" strokeOpacity="0.7" />
      <line x1="21" y1="17" x2="30" y2="23" strokeWidth="1" strokeOpacity="0.4" />
    </svg>
  );
}

export function PrismLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 select-none", className)}>
      <PrismIcon className="size-6" />
      <span className="font-onest text-xl font-medium tracking-tight">PRism</span>
    </span>
  );
}
