import type { Metadata } from "next";

import { EmptyState } from "@/features/dashboard/components/empty-state";
import { PageBody } from "@/features/dashboard/components/page-body";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { requireAuth } from "@/features/auth/actions";
import { getInstallationStatus } from "@/features/github/server/installation";
import { getPullRequests } from "@/features/reviews/server/get-pull-requests";
import { PullRequestList } from "@/features/reviews/components/pull-request-list";

export const metadata: Metadata = {
  title: "Pull requests",
};

function PullRequestsNotConnected() {
  return (
    <PageBody>
      <EmptyState
        title="Connect GitHub first"
        description="Install the GitHub App to see pull requests captured for review."
        href={DASHBOARD_ROUTES.github}
        action="Go to GitHub App"
      />
    </PageBody>
  );
}

export default async function DashboardPullRequestPage() {
  const session = await requireAuth();
  const installation = await getInstallationStatus(session.user.id);

  const header = (
    <DashboardHeader
      title="Pull requests"
      description="Track webhook-captured pull requests, review status, and stored AI feedback."
    />
  );

  if (!installation.connected) {
    return (
      <>
        {header}
        <PullRequestsNotConnected />
      </>
    );
  }

  const feed = await getPullRequests(session.user.id);

  return (
    <>
      {header}
      <PullRequestList feed={feed} />
    </>
  );
}
