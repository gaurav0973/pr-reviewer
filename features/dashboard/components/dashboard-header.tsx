"use client";

import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

type DashboardHeaderProps = {
  title: string;
  description?: string;
};

export function DashboardHeader({ title, description }: DashboardHeaderProps) {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-[#262626] bg-[#0A0A0A] px-6">
      <div className="flex items-center gap-3 min-w-0">
        <SidebarTrigger className="-ml-1 text-[#737373] hover:text-[#FAFAFA]" />
        <Separator orientation="vertical" className="h-4 bg-[#262626]" />
        <div className="flex flex-col min-w-0">
          <h1 className="truncate text-sm font-extrabold uppercase tracking-tight text-[#FAFAFA]">
            {title}
          </h1>
          {description ? (
            <p className="truncate text-[11px] font-mono text-[#737373]">
              {description}
            </p>
          ) : null}
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-3 text-xs font-mono text-[#737373]">
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 bg-[#FF3D00]" />
          <span className="text-[10px] tracking-widest uppercase">WORKSPACE ACTIVE</span>
        </span>
      </div>
    </header>
  );
}
