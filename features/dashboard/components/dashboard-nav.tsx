"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutIcon, GitBranch, GithubLogo, Gear } from "@phosphor-icons/react";

import {
  DASHBOARD_NAV_ITEMS,
  type DashboardRoute,
} from "@/features/dashboard/lib/routes";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const NAV_ICONS = {
  "layout-dashboard": LayoutIcon,
  "folder-git-2": GitBranch,
  github: GithubLogo,
  settings: Gear,
} as const;

function isNavActive(pathname: string, href: DashboardRoute) {
  if (href === "/dashboard") {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#737373] px-2 py-1">
        // WORKSPACE
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu className="gap-1">
          {DASHBOARD_NAV_ITEMS.map((item) => {
            const Icon = NAV_ICONS[item.icon];
            const active = isNavActive(pathname, item.href);

            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={active}
                  tooltip={item.title}
                  className={`rounded-none text-xs font-mono uppercase tracking-wider transition-all duration-150 relative ${
                    active
                      ? "bg-[#141414] text-[#FAFAFA] border-l-2 border-[#FF3D00]"
                      : "text-[#737373] hover:text-[#FAFAFA] hover:bg-[#121212]"
                  }`}
                >
                  <Link href={item.href} className="flex items-center gap-2.5">
                    <Icon className={`size-4 ${active ? "text-[#FF3D00]" : "text-[#737373]"}`} />
                    <span className="font-medium">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
