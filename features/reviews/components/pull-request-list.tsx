"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { SearchInput } from "@/components/ui/search-input";
import { Segmented } from "@/components/ui/segmented";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/features/dashboard/components/empty-state";
import { PageBody } from "@/features/dashboard/components/page-body";
import { StatCard } from "@/features/dashboard/components/stat-card";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";
import { getStatusLabel, getStatusTone } from "@/features/dashboard/lib/status-style";

import type {
  PullRequestFeed,
  PullRequestListItem,
} from "@/features/reviews/server/get-pull-requests";

type Filter = "all" | "pending" | "processing" | "reviewed" | "rate_limited";

const FILTERS: Array<{ value: Filter; label: string }> = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "processing", label: "Processing" },
  { value: "reviewed", label: "Reviewed" },
  { value: "rate_limited", label: "Rate limited" },
];

function formatRelativeTime(value: string) {
  return formatDistanceToNow(new Date(value), { addSuffix: true });
}

function StatusChip({ status }: { status: PullRequestListItem["status"] }) {
  return <Chip tone={getStatusTone(status)}>{getStatusLabel(status)}</Chip>;
}

function ReviewSnippet({ item }: { item: PullRequestListItem }) {
  return (
    <Card id={`review-${item.id}`} className="scroll-mt-20 gap-3 p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <CardTitle>
            #{item.prNumber} {item.title}
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            {item.repoFullName} · @{item.authorLogin ?? "unknown"} · reviewed{" "}
            {formatRelativeTime(item.reviewedAt ?? item.updatedAt)}
          </p>
        </div>
        <StatusChip status={item.status} />
      </div>
      <pre className="max-h-96 overflow-auto rounded-lg border border-border p-4 font-mono text-xs leading-6 whitespace-pre-wrap">
        {item.reviewComment ?? "No review text was stored for this pull request."}
      </pre>
    </Card>
  );
}

export function PullRequestList({ feed }: { feed: PullRequestFeed }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");

  const visibleItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return feed.items.filter((item) => {
      if (filter !== "all" && item.status !== filter) {
        return false;
      }

      if (!query) {
        return true;
      }

      return [
        item.title,
        item.repoFullName,
        item.authorLogin ?? "",
        String(item.prNumber),
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [feed.items, filter, search]);

  const counts = {
    all: feed.summary.total,
    pending: feed.summary.pending,
    processing: feed.summary.processing,
    reviewed: feed.summary.reviewed,
    rate_limited: feed.summary.rateLimited,
  };

  const reviewedItems = feed.items.filter((item) => item.status === "reviewed");

  const rows =
    visibleItems.length > 0 ? (
      visibleItems.map((item) => (
        <TableRow key={item.id}>
          <TableCell>
            <div className="flex min-w-56 flex-col gap-0.5">
              <span className="font-semibold">
                #{item.prNumber} {item.title}
              </span>
              <span className="text-xs text-muted-foreground">
                {item.repoFullName}
              </span>
            </div>
          </TableCell>
          <TableCell className="whitespace-nowrap text-muted-foreground">
            @{item.authorLogin ?? "unknown"}
          </TableCell>
          <TableCell className="whitespace-nowrap text-muted-foreground">
            {item.baseBranch}
          </TableCell>
          <TableCell>
            <StatusChip status={item.status} />
          </TableCell>
          <TableCell className="whitespace-nowrap text-muted-foreground">
            {formatRelativeTime(item.updatedAt)}
          </TableCell>
          <TableCell className="text-right">
            {item.reviewComment ? (
              <Button size="sm" asChild>
                <Link href={`#review-${item.id}`}>Read review</Link>
              </Button>
            ) : (
              <span className="text-xs whitespace-nowrap text-muted-foreground">No review yet</span>
            )}
          </TableCell>
        </TableRow>
      ))
    ) : (
      <TableRow>
        <TableCell colSpan={6} className="py-12 text-center text-muted-foreground">
          No pull requests match your filters.
        </TableCell>
      </TableRow>
    );

  return (
    <PageBody>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total pull requests" value={counts.all} description="Captured from webhooks." />
        <StatCard title="Pending" value={counts.pending} description="Waiting in the queue." />
        <StatCard title="Processing" value={counts.processing} description="Being analysed now." />
        <StatCard title="Reviewed" value={counts.reviewed} description="Posted on GitHub." />
      </div>

      {feed.items.length === 0 ? (
        <EmptyState
          title="No pull requests yet"
          description="Reviews appear here once the GitHub App receives a pull request."
          href={DASHBOARD_ROUTES.github}
          action="Check GitHub App setup"
        />
      ) : (
        <section className="space-y-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <Segmented
              label="Filter by status"
              value={filter}
              onChange={setFilter}
              options={FILTERS.map((item) => ({
                value: item.value,
                label: `${item.label} (${counts[item.value]})`,
              }))}
            />
            <SearchInput
              aria-label="Search pull requests"
              placeholder="Search pull requests"
              wrapperClassName="sm:w-64"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pull request</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Base branch</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last updated</TableHead>
                <TableHead className="text-right">Review</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>{rows}</TableBody>
          </Table>
        </section>
      )}

      {reviewedItems.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-2xl font-medium">Latest reviews</h2>
          {reviewedItems.slice(0, 5).map((item) => (
            <ReviewSnippet key={item.id} item={item} />
          ))}
        </section>
      ) : null}
    </PageBody>
  );
}
