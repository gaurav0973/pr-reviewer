import React from "react";
import { cn } from "@/lib/utils";

interface PrismLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  showTagline?: boolean;
}

export function PrismIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {/* Prism Triangle with sharp vertices */}
      <polygon
        points="16,3 30,28 2,28"
        fill="none"
        stroke="#FAFAFA"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
      {/* Incident White Ray */}
      <line
        x1="2"
        y1="19"
        x2="11"
        y2="19"
        stroke="#FAFAFA"
        strokeWidth="1.5"
      />
      {/* Refracted Vermillion Spectral Ray (The Accent Core) */}
      <line
        x1="11"
        y1="19"
        x2="21"
        y2="17"
        stroke="#FF3D00"
        strokeWidth="2"
      />
      <line
        x1="21"
        y1="17"
        x2="30"
        y2="13"
        stroke="#FF3D00"
        strokeWidth="2"
      />
      {/* Secondary spectral dispersion lines */}
      <line
        x1="21"
        y1="17"
        x2="30"
        y2="18"
        stroke="#FAFAFA"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      <line
        x1="21"
        y1="17"
        x2="30"
        y2="23"
        stroke="#737373"
        strokeWidth="1"
        strokeOpacity="0.5"
      />
      {/* Center Refraction Core point */}
      <rect x="10" y="18" width="2" height="2" fill="#FF3D00" />
    </svg>
  );
}

export function PrismLogo({
  className,
  size = "md",
  showText = true,
  showTagline = false,
}: PrismLogoProps) {
  const iconSizes = {
    sm: "size-4",
    md: "size-5",
    lg: "size-7",
    xl: "size-9",
  };

  const textSizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl",
    xl: "text-2xl",
  };

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <div className="relative flex items-center justify-center p-1.5 border border-[#262626] bg-[#0F0F0F]">
        <PrismIcon className={iconSizes[size]} />
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span
              className={cn(
                "font-extrabold tracking-[-0.04em] uppercase text-[#FAFAFA]",
                textSizes[size]
              )}
              style={{ fontFamily: "var(--font-inter-tight), sans-serif" }}
            >
              PR<span className="text-[#FF3D00]">ISM</span>
            </span>
            <span className="text-[10px] font-mono tracking-widest text-[#737373] px-1 py-0.5 border border-[#262626] uppercase">
              AI
            </span>
          </div>

          {showTagline && (
            <span className="text-[10px] font-mono tracking-wider text-[#737373] uppercase mt-0.5">
              Review from every angle
            </span>
          )}
        </div>
      )}
    </div>
  );
}
