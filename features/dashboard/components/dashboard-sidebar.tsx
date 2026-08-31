import Link from "next/link";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { DashboardNav } from "@/features/dashboard/components/dashboard-nav";
import { SidebarUserButton } from "@/features/dashboard/components/sidebar-user-button";
import { PrismLogo, PrismIcon } from "@/components/ui/prism-logo";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { UserMenuUser } from "@/features/auth/components/user-menu";

type DashboardSidebarProps = {
  user: UserMenuUser;
  plan?: string;
};

export function DashboardSidebar({
  user,
  plan = "Pro",
}: DashboardSidebarProps) {
  return (
    <Sidebar collapsible="icon" className="border-r border-[#262626] bg-[#0A0A0A]">
      <SidebarHeader className="border-b border-[#262626] p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild size="lg" tooltip="PRism" className="hover:bg-[#141414] rounded-none">
              <Link href={DASHBOARD_ROUTES.overview} className="flex items-center gap-2.5">
                <span className="flex size-7 shrink-0 items-center justify-center border border-[#262626] bg-[#0F0F0F]">
                  <PrismIcon className="size-4" />
                </span>

                <span className="grid flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
                  <span className="font-extrabold uppercase tracking-tight text-sm text-[#FAFAFA]" style={{ fontFamily: "var(--font-inter-tight), sans-serif" }}>
                    PR<span className="text-[#FF3D00]">ISM</span>
                  </span>
                  <span className="text-[10px] font-mono tracking-widest text-[#737373] uppercase">
                    AI REVIEWER
                  </span>
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <DashboardNav />
      </SidebarContent>

      <SidebarFooter className="border-t border-[#262626] p-2 bg-[#0A0A0A]">
        <SidebarUserButton user={user} plan={plan} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
