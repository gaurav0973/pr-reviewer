import { Backdrop } from "@/components/chaiui/backdrop";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { UserMenuUser } from "@/features/auth/components/user-menu";
import { DashboardSidebar } from "@/features/dashboard/components/dashboard-sidebar";

type DashboardShellProps = {
  children: React.ReactNode;
  user: UserMenuUser;
  plan?: string;
};

export function DashboardShell({ children, user, plan }: DashboardShellProps) {
  return (
    <TooltipProvider>
      <SidebarProvider>
        <DashboardSidebar user={user} plan={plan} />
        <SidebarInset className="relative isolate min-h-svh min-w-0 overflow-x-clip">
          <Backdrop />
          {children}
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
