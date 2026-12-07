"use client";

import { ThemeSwitcher } from "@/components/chaiui/theme-switcher";
import { SidebarTrigger } from "@/components/ui/sidebar";

type DashboardHeaderProps = {
  title: string;
  description?: string;
};

export function DashboardHeader({ title, description }: DashboardHeaderProps) {
  return (
    <>
      <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border bg-background/60 px-4 backdrop-blur-md">
        <SidebarTrigger />
        <ThemeSwitcher />
      </header>
      <div className="mx-auto w-full max-w-6xl space-y-1 px-6 pt-8 sm:px-10">
        <h1 className="text-2xl font-medium sm:text-3xl">{title}</h1>
        {description ? <p className="text-muted-foreground">{description}</p> : null}
      </div>
    </>
  );
}
