"use client";

import Link from "next/link";
import {
  GitBranchIcon,
  GithubLogoIcon,
  ListChecksIcon,
  RocketLaunchIcon,
  RowsIcon,
  GearIcon,
} from "@phosphor-icons/react";
import { formatDistanceToNow } from "date-fns";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Badge } from "@/components/ui/badge";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { statusBadge } from "@/features/dashboard/lib/status-style";

import type { DashboardOverview } from "@/features/dashboard/server/get-dashboard-overview";

function formatRelativeTime(value: string) {
  return formatDistanceToNow(new Date(value), { addSuffix: true });
}

function getPlanTone(plan: DashboardOverview["subscription"]["plan"]) {
  return plan === "pro" ? "info" : "neutral";
}

function getStatusTone(status: string) {
  if (status === "reviewed" || status === "synced") {
    return "success";
  }

  if (status === "processing" || status === "syncing") {
    return "info";
  }

  if (status === "rate_limited" || status === "failed") {
    return "warning";
  }

  return "neutral";
}

function MetricCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <Card className="border border-[#262626] bg-[#0F0F0F] p-5 space-y-3 relative hover:border-[#FF3D00] transition-colors">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#737373]">
          // {title}
        </span>
        <span className="text-[#FF3D00] p-1 border border-[#262626] bg-[#141414]">
          {icon}
        </span>
      </div>

      <div className="space-y-1">
        <span className="text-3xl sm:text-4xl font-black font-mono tracking-tight text-[#FAFAFA] block">
          {value}
        </span>
        <p className="text-xs text-[#737373] leading-relaxed">{description}</p>
      </div>
    </Card>
  );
}

function QuickAction({
  href,
  label,
  description,
  icon,
}: {
  href: string;
  label: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <Button
      asChild
      variant="outline"
      className="h-auto w-full items-start justify-start gap-3 rounded-none border border-[#262626] bg-[#0F0F0F] p-4 text-left hover:border-[#FAFAFA] hover:bg-[#FAFAFA] hover:text-[#0A0A0A] group transition-all"
    >
      <Link href={href} className="flex items-start gap-3 w-full">
        <span className="mt-0.5 rounded-none border border-[#262626] bg-[#141414] p-2 text-[#FF3D00] group-hover:text-black group-hover:bg-white group-hover:border-black transition-colors">
          {icon}
        </span>
        <span className="flex flex-col items-start gap-0.5 min-w-0">
          <span className="font-bold tracking-tight uppercase text-xs">
            {label}
          </span>
          <span className="text-[11px] font-mono text-[#737373] group-hover:text-black/70">
            {description}
          </span>
        </span>
      </Link>
    </Button>
  );
}

function PullRequestEmptyState() {
  return (
    <Empty className="border border-dashed border-[#262626] bg-[#0F0F0F] py-12">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="border border-[#262626] bg-[#141414] text-[#FF3D00]">
          <RowsIcon className="size-5" />
        </EmptyMedia>
        <EmptyTitle className="font-bold uppercase tracking-tight text-sm text-[#FAFAFA]">
          NO PULL REQUESTS CAPTURED YET
        </EmptyTitle>
        <EmptyDescription className="text-xs font-mono text-[#737373] max-w-sm">
          Once the GitHub App receives pull request webhooks, recent reviews and
          queue activity will appear here.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild size="sm" variant="default">
          <Link href={DASHBOARD_ROUTES.github}>Open GitHub App setup</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}

function InstallationEmptyState() {
  return (
    <Empty className="border border-dashed border-[#262626] bg-[#0F0F0F] py-12">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="border border-[#262626] bg-[#141414] text-[#FF3D00]">
          <GithubLogoIcon className="size-5" />
        </EmptyMedia>
        <EmptyTitle className="font-bold uppercase tracking-tight text-sm text-[#FAFAFA]">
          CONNECT GITHUB REPOSITORIES
        </EmptyTitle>
        <EmptyDescription className="text-xs font-mono text-[#737373] max-w-sm">
          Install the PRism GitHub App to unlock repository sync, multi-angle
          pull request reviews, and queue tracking.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild size="sm" variant="default">
          <Link href={DASHBOARD_ROUTES.github}>Install GitHub App</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}

export function DashboardOverviewPanel({
  overview,
}: {
  overview: DashboardOverview;
}) {
  const installationLabel = overview.installation.connected
    ? `Installed on @${overview.installation.accountLogin ?? "GitHub"}`
    : "GitHub App disconnected";

  const planLabel = overview.subscription.plan === "pro" ? "Pro" : "Free";
  const planTone = getPlanTone(overview.subscription.plan);
  const reviewsUsed =
    overview.usage.limit === null
      ? `${overview.usage.used} used`
      : `${overview.usage.used}/${overview.usage.limit}`;

  return (
    <div className="flex flex-1 flex-col gap-8 p-6 lg:p-8 bg-[#0A0A0A]">
      {/* Top Banner Section */}
      <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card className="border border-[#262626] bg-[#0F0F0F] p-8 space-y-6 relative overflow-hidden">
          <div className="h-1 w-20 bg-[#FF3D00]" />

          <CardHeader className="space-y-4 p-0">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF3D00] block">
                  // WORKSPACE STATUS
                </span>
                <CardTitle className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#FAFAFA]">
                  MULTI-ANGLE CODE REVIEW PIPELINE
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm text-[#737373] leading-relaxed">
                  Track repository syncing health, inspect incoming pull request
                  webhook queues, and monitor monthly review allocation.
                </CardDescription>
              </div>

              <span className={statusBadge(planTone)}>
                {planLabel} PLAN
              </span>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href={DASHBOARD_ROUTES.pullRequest}>
                <Button size="sm" variant="default">
                  Inspect Pull Requests
                </Button>
              </Link>
              <Link href={DASHBOARD_ROUTES.repos}>
                <Button size="sm" variant="outline">
                  Browse Repositories
                </Button>
              </Link>
              <Link href={DASHBOARD_ROUTES.settings}>
                <Button size="sm" variant="ghost">
                  Settings
                </Button>
              </Link>
            </div>
          </CardHeader>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 pt-4 border-t border-[#262626]">
            <MetricCard
              title="REVIEWS THIS MONTH"
              value={reviewsUsed}
              description="Unlimited on Pro plan."
              icon={<ListChecksIcon className="size-4" />}
            />
            <MetricCard
              title="TOTAL PRS"
              value={String(overview.pullRequests.counts.total)}
              description="Webhook-captured PRs."
              icon={<GitBranchIcon className="size-4" />}
            />
            <MetricCard
              title="REPOS SYNCED"
              value={String(overview.repoSync.total)}
              description="Pinecone vectorized."
              icon={<RowsIcon className="size-4" />}
            />
            <MetricCard
              title="SUBSCRIPTION"
              value={planLabel.toUpperCase()}
              description={
                overview.subscription.status === "active"
                  ? "Active billing state."
                  : `Status: ${overview.subscription.status}`
              }
              icon={<RocketLaunchIcon className="size-4" />}
            />
          </div>
        </Card>

        {/* Workspace Health Card */}
        <Card className="border border-[#262626] bg-[#0F0F0F] p-6 space-y-6 flex flex-col justify-between">
          <CardHeader className="p-0 space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF3D00]">
              // GITHUB INTEGRATION
            </span>
            <CardTitle className="text-lg font-bold uppercase tracking-tight text-[#FAFAFA]">
              INTEGRATION HEALTH
            </CardTitle>
            <CardDescription className="text-xs font-mono text-[#737373]">
              {installationLabel}
            </CardDescription>
          </CardHeader>

          <CardContent className="p-0 space-y-4">
            {overview.installation.connected ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border border-[#262626] bg-[#141414] p-3">
                  <div>
                    <p className="text-xs font-bold text-[#FAFAFA]">GitHub App</p>
                    <p className="text-[11px] font-mono text-[#737373]">
                      @{overview.installation.accountLogin ?? "Connected"}
                    </p>
                  </div>
                  <Badge variant="success">ACTIVE</Badge>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="border border-[#262626] bg-[#0A0A0A] p-3 space-y-1">
                    <span className="text-[10px] font-mono text-[#737373] uppercase block">
                      QUEUE PENDING
                    </span>
                    <span className="text-xl font-bold font-mono text-[#FAFAFA]">
                      {overview.pullRequests.counts.pending}
                    </span>
                  </div>
                  <div className="border border-[#262626] bg-[#0A0A0A] p-3 space-y-1">
                    <span className="text-[10px] font-mono text-[#737373] uppercase block">
                      VECTORS SYNCED
                    </span>
                    <span className="text-xl font-bold font-mono text-green-400">
                      {overview.repoSync.synced}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <InstallationEmptyState />
            )}
          </CardContent>

          <div className="pt-2">
            <Link href={DASHBOARD_ROUTES.github} className="w-full block">
              <Button variant="outline" size="sm" className="w-full">
                Manage GitHub App
              </Button>
            </Link>
          </div>
        </Card>
      </section>

      {/* Bottom Grid: Recent PRs + Quick Actions & Pipeline */}
      <section className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        {/* Recent Pull Requests */}
        <Card className="border border-[#262626] bg-[#0F0F0F] p-6 space-y-6">
          <CardHeader className="p-0 flex flex-row items-center justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF3D00] block">
                // RECENT ACTIVITY
              </span>
              <CardTitle className="text-lg font-bold uppercase tracking-tight text-[#FAFAFA]">
                LATEST PULL REQUESTS
              </CardTitle>
            </div>
            <Link href={DASHBOARD_ROUTES.pullRequest}>
              <Button variant="ghost" size="xs" className="font-mono text-[10px]">
                VIEW ALL →
              </Button>
            </Link>
          </CardHeader>

          <CardContent className="p-0">
            {overview.pullRequests.recent.length === 0 ? (
              <PullRequestEmptyState />
            ) : (
              <div className="space-y-3">
                {overview.pullRequests.recent.map((item) => (
                  <article
                    key={item.id}
                    className="border border-[#262626] bg-[#0A0A0A] p-4 space-y-2 hover:border-[#FAFAFA] transition-colors"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-bold text-xs sm:text-sm text-[#FAFAFA] truncate">
                          #{item.prNumber} {item.title}
                        </p>
                        <p className="text-[11px] font-mono text-[#737373]">
                          {item.repoFullName}
                        </p>
                      </div>
                      <span className={statusBadge(getStatusTone(item.status))}>
                        {item.status.replace("_", " ")}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] font-mono text-[#737373]">
                      <span>@{item.authorLogin ?? "unknown"}</span>
                      <span>•</span>
                      <span>{formatRelativeTime(item.updatedAt)}</span>
                    </div>

                    {item.reviewComment ? (
                      <p className="line-clamp-2 text-xs font-mono text-[#737373] bg-[#141414] p-2 border border-[#262626]">
                        {item.reviewComment}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions & Pipeline Status */}
        <div className="space-y-6">
          <Card className="border border-[#262626] bg-[#0F0F0F] p-6 space-y-4">
            <CardHeader className="p-0">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF3D00] block">
                // SHORTCUTS
              </span>
              <CardTitle className="text-lg font-bold uppercase tracking-tight text-[#FAFAFA]">
                QUICK ACTIONS
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 grid gap-2.5">
              <QuickAction
                href={DASHBOARD_ROUTES.github}
                label="CONNECT GITHUB APP"
                description="Manage authorized repositories & orgs."
                icon={<GithubLogoIcon className="size-4" />}
              />
              <QuickAction
                href={DASHBOARD_ROUTES.repos}
                label="REPOSITORY REPOS"
                description="Vectorize trees & inspect sync health."
                icon={<RowsIcon className="size-4" />}
              />
              <QuickAction
                href={DASHBOARD_ROUTES.pullRequest}
                label="PULL REQUEST QUEUE"
                description="Inspect multi-angle review comments."
                icon={<GitBranchIcon className="size-4" />}
              />
              <QuickAction
                href={DASHBOARD_ROUTES.settings}
                label="SETTINGS & PRO PLAN"
                description="Manage subscription & API limits."
                icon={<GearIcon className="size-4" />}
              />
            </CardContent>
          </Card>

          {/* Pipeline Snapshot */}
          <Card className="border border-[#262626] bg-[#0F0F0F] p-6 space-y-4">
            <CardHeader className="p-0">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF3D00] block">
                // LIVE METRICS
              </span>
              <CardTitle className="text-lg font-bold uppercase tracking-tight text-[#FAFAFA]">
                REVIEW PIPELINE
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between border-b border-[#262626] py-2">
                <span className="text-[#737373]">QUEUED (PENDING)</span>
                <span className={statusBadge(getStatusTone("pending"))}>
                  {overview.pullRequests.counts.pending}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[#262626] py-2">
                <span className="text-[#737373]">AGENT PROCESSING</span>
                <span className={statusBadge(getStatusTone("processing"))}>
                  {overview.pullRequests.counts.processing}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[#262626] py-2">
                <span className="text-[#737373]">SUCCESSFULLY REVIEWED</span>
                <span className={statusBadge(getStatusTone("reviewed"))}>
                  {overview.pullRequests.counts.reviewed}
                </span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-[#737373]">RATE LIMITED / DELAYED</span>
                <span className={statusBadge(getStatusTone("rate_limited"))}>
                  {overview.pullRequests.counts.rateLimited}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
