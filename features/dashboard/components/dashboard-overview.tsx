"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { EmptyState } from "@/features/dashboard/components/empty-state";
import { PageBody } from "@/features/dashboard/components/page-body";
import { StatCard } from "@/features/dashboard/components/stat-card";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { getStatusLabel, getStatusTone } from "@/features/dashboard/lib/status-style";
import type { DashboardOverview } from "@/features/dashboard/server/get-dashboard-overview";

function formatRelativeTime(value: string) {
  return formatDistanceToNow(new Date(value), { addSuffix: true });
}

export function DashboardOverviewPanel({ overview }: { overview: DashboardOverview }) {
  const { installation, pullRequests, repoSync, subscription, usage } = overview;
  const planLabel = subscription.plan === "pro" ? "Pro" : "Free";
  const reviewsUsed = usage.limit === null ? usage.used : `${usage.used}/${usage.limit}`;

  const pipeline = [
    { label: "Pending", count: pullRequests.counts.pending },
    { label: "Processing", count: pullRequests.counts.processing },
    { label: "Reviewed", count: pullRequests.counts.reviewed },
    { label: "Rate limited", count: pullRequests.counts.rateLimited },
  ];

  return (
    <PageBody>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Reviews this month"
          value={reviewsUsed}
          description={usage.limit === null ? "Unlimited on Pro." : "Included in the Free plan."}
        />
        <StatCard title="Pull requests" value={pullRequests.counts.total} description="Captured from webhooks." />
        <StatCard title="Repositories" value={repoSync.total} description="Indexed for context." />
        <StatCard
          title="Plan"
          value={planLabel}
          description={subscription.status === "active" ? "Billing is active." : `Status: ${subscription.status}`}
        />
      </section>

      {!installation.connected ? (
        <EmptyState
          title="Connect your repositories"
          description="Install the PRism GitHub App to sync repositories and get pull request reviews."
          href={DASHBOARD_ROUTES.github}
          action="Install the GitHub App"
        />
      ) : null}

      <section className="grid items-start gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card className="gap-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <CardTitle>Latest pull requests</CardTitle>
            <Button asChild variant="muted" size="sm">
              <Link href={DASHBOARD_ROUTES.pullRequest}>View all</Link>
            </Button>
          </div>

          {pullRequests.recent.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Reviews appear here once the GitHub App receives a pull request.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {pullRequests.recent.map((item) => (
                <li key={item.id} className="space-y-1.5 py-4 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <p className="min-w-0 truncate text-sm font-semibold">
                      #{item.prNumber} {item.title}
                    </p>
                    <Chip tone={getStatusTone(item.status)}>{getStatusLabel(item.status)}</Chip>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {item.repoFullName} · @{item.authorLogin ?? "unknown"} · {formatRelativeTime(item.updatedAt)}
                  </p>
                  {item.reviewComment ? (
                    <p className="line-clamp-2 text-xs text-muted-foreground">{item.reviewComment}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </Card>

        <div className="grid gap-6">
          <Card className="gap-3 p-5">
            <CardTitle>Review pipeline</CardTitle>
            <dl className="divide-y divide-border text-sm">
              {pipeline.map((row) => (
                <div key={row.label} className="flex items-center justify-between py-2.5">
                  <dt className="text-muted-foreground">{row.label}</dt>
                  <dd className="font-semibold tabular-nums">{row.count}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card className="gap-3 p-5">
            <CardTitle>GitHub integration</CardTitle>
            <p className="text-sm text-muted-foreground">
              {installation.connected
                ? `Installed on @${installation.accountLogin ?? "GitHub"}. Repositories synced: ${repoSync.synced}.`
                : "The GitHub App is not connected."}
            </p>
            <Button asChild size="sm" className="w-fit">
              <Link href={DASHBOARD_ROUTES.github}>Manage GitHub App</Link>
            </Button>
          </Card>
        </div>
      </section>
    </PageBody>
  );
}
