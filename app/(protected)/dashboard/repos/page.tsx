import type { Metadata } from "next";

import { EmptyState } from "@/features/dashboard/components/empty-state";
import { PageBody } from "@/features/dashboard/components/page-body";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";

import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { getInstallationStatus } from "@/features/github/server/installation";

import { requireAuth } from "@/features/auth/actions";
import { RepoList } from "@/features/dashboard/components/repo-list";

export const metadata: Metadata = {
  title: "Repositories",
};

function ReposNotConnected() {
  return (
    <PageBody>
      <EmptyState
        title="Connect GitHub first"
        description="Install the GitHub App to see your repositories."
        href={DASHBOARD_ROUTES.github}
        action="Go to GitHub App"
      />
    </PageBody>
  );
}

/**
 * Repositories list page with GitHub connection guard.
 *
 * @returns Header plus either connect prompt or interactive repo table.
 */
export default async function DashboardReposPage() {
  const session = await requireAuth();
  const installation = await getInstallationStatus(session.user.id);

  const header = (
    <DashboardHeader
      title="Repositories"
      description="All public and private repositories available to the GitHub App."
    />
  );

  if (!installation.connected) {
    return (
      <>
        {header}
        <ReposNotConnected />
      </>
    );
  }

  return (
    <>
      {header}
      <RepoList />
    </>
  );
}
