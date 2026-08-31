"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { useMemo, useState } from "react";
import { MagnifyingGlassIcon, FileTextIcon } from "@phosphor-icons/react";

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
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { statusBadge } from "@/features/dashboard/lib/status-style";

import type {
  PullRequestFeed,
  PullRequestListItem,
} from "@/features/reviews/server/get-pull-requests";

type Filter = "all" | "pending" | "processing" | "reviewed" | "rate_limited";

const FILTERS: Array<{ value: Filter; label: string }> = [
  { value: "all", label: "ALL" },
  { value: "pending", label: "PENDING" },
  { value: "processing", label: "PROCESSING" },
  { value: "reviewed", label: "REVIEWED" },
  { value: "rate_limited", label: "RATE LIMITED" },
];

function formatRelativeTime(value: string) {
  return formatDistanceToNow(new Date(value), { addSuffix: true });
}

function getStatusTone(status: PullRequestListItem["status"]) {
  if (status === "reviewed") {
    return "success";
  }

  if (status === "processing") {
    return "info";
  }

  if (status === "rate_limited") {
    return "warning";
  }

  return "neutral";
}

function getStatusLabel(status: PullRequestListItem["status"]) {
  if (status === "rate_limited") {
    return "rate limited";
  }

  return status;
}

function StatusPill({ status }: { status: PullRequestListItem["status"] }) {
  return (
    <span className={statusBadge(getStatusTone(status))}>
      {getStatusLabel(status)}
    </span>
  );
}

function StatCard({
  title,
  value,
  description,
}: {
  title: string;
  value: number;
  description: string;
}) {
  return (
    <Card className="border border-[#262626] bg-[#0F0F0F] p-5 space-y-2">
      <span className="text-[10px] font-mono uppercase tracking-widest text-[#737373] block">
        // {title}
      </span>
      <span className="text-3xl font-black font-mono text-[#FAFAFA] tracking-tight block">
        {value}
      </span>
      <p className="text-xs text-[#737373] leading-relaxed">{description}</p>
    </Card>
  );
}

function PullRequestEmpty() {
  return (
    <Empty className="border border-dashed border-[#262626] bg-[#0F0F0F] py-12">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="border border-[#262626] bg-[#141414] text-[#FF3D00]">
          <FileTextIcon className="size-5" />
        </EmptyMedia>
        <EmptyTitle className="font-bold uppercase tracking-tight text-sm text-[#FAFAFA]">
          NO PULL REQUESTS CAPTURED YET
        </EmptyTitle>
        <EmptyDescription className="text-xs font-mono text-[#737373] max-w-sm">
          Once the GitHub App receives a pull request webhook, the multi-angle
          review queue will appear here.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild size="sm" variant="default">
          <Link href="/dashboard/github">Check GitHub App setup</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}

function ReviewSnippet({ item }: { item: PullRequestListItem }) {
  return (
    <Card id={`review-${item.id}`} className="scroll-mt-24 border border-[#262626] bg-[#0F0F0F] p-6 space-y-4">
      <div className="h-0.5 w-12 bg-[#FF3D00]" />
      <CardHeader className="p-0 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base font-bold text-[#FAFAFA]">
              #{item.prNumber} {item.title}
            </CardTitle>
            <CardDescription className="text-xs font-mono text-[#737373]">
              {item.repoFullName} • @{item.authorLogin ?? "unknown"}
            </CardDescription>
          </div>
          <StatusPill status={item.status} />
        </div>
        <p className="text-[11px] font-mono text-[#737373]">
          Reviewed{" "}
          {item.reviewedAt
            ? formatRelativeTime(item.reviewedAt)
            : formatRelativeTime(item.updatedAt)}
        </p>
      </CardHeader>
      <CardContent className="p-0">
        <pre className="max-h-96 overflow-auto whitespace-pre-wrap rounded-none border border-[#262626] bg-[#0A0A0A] p-4 font-mono text-xs leading-6 text-[#FAFAFA]">
          {item.reviewComment ??
            "No review text was stored for this pull request."}
        </pre>
      </CardContent>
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
        <TableRow key={item.id} className="hover:bg-[#141414] border-b border-[#262626]">
          <TableCell>
            <div className="flex flex-col gap-0.5">
              <span className="font-bold text-xs sm:text-sm text-[#FAFAFA]">
                #{item.prNumber} {item.title}
              </span>
              <span className="text-[11px] font-mono text-[#737373]">
                {item.repoFullName}
              </span>
            </div>
          </TableCell>
          <TableCell className="font-mono text-xs text-[#737373]">
            @{item.authorLogin ?? "unknown"}
          </TableCell>
          <TableCell className="font-mono text-xs text-[#737373]">
            {item.baseBranch}
          </TableCell>
          <TableCell>
            <StatusPill status={item.status} />
          </TableCell>
          <TableCell className="font-mono text-xs text-[#737373]">
            {formatRelativeTime(item.updatedAt)}
          </TableCell>
          <TableCell className="text-right">
            {item.reviewComment ? (
              <Button size="xs" variant="outline" asChild>
                <Link href={`#review-${item.id}`}>JUMP TO REVIEW</Link>
              </Button>
            ) : (
              <Button size="xs" variant="ghost" disabled>
                NO REVIEW YET
              </Button>
            )}
          </TableCell>
        </TableRow>
      ))
    ) : (
      <TableRow>
        <TableCell colSpan={6} className="text-center font-mono text-xs text-[#737373] py-12">
          NO PULL REQUESTS MATCH YOUR FILTERS.
        </TableCell>
      </TableRow>
    );

  return (
    <div className="flex flex-1 flex-col gap-8 p-6 lg:p-8 bg-[#0A0A0A]">
      {/* Top Metric Cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="TOTAL PULL REQUESTS"
          value={counts.all}
          description="All captured PR webhook events."
        />
        <StatCard
          title="PENDING IN QUEUE"
          value={counts.pending}
          description="Waiting for agent dispatch."
        />
        <StatCard
          title="PROCESSING"
          value={counts.processing}
          description="Diff chunking & multi-angle analysis."
        />
        <StatCard
          title="COMPLETED REVIEWS"
          value={counts.reviewed}
          description="Posted directly to GitHub PR threads."
        />
      </div>

      {/* Main Table Card */}
      <Card className="border border-[#262626] bg-[#0F0F0F] p-6 space-y-6">
        <CardHeader className="p-0">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF3D00] block">
            // QUEUE BROWSER
          </span>
          <CardTitle className="text-lg font-bold uppercase tracking-tight text-[#FAFAFA]">
            PULL REQUEST EVENTS
          </CardTitle>
          <CardDescription className="text-xs text-[#737373]">
            Search captured pull requests, inspect review progress, and read
            stored AI feedback.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-0 space-y-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <Tabs
              value={filter}
              onValueChange={(value) => setFilter(value as Filter)}
            >
              <TabsList>
                {FILTERS.map((item) => (
                  <TabsTrigger key={item.value} value={item.value}>
                    {item.label} ({counts[item.value]})
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <div className="relative w-full max-w-sm">
              <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="SEARCH PRS…"
                className="pl-9 font-mono text-xs uppercase placeholder:normal-case"
              />
            </div>
          </div>

          {feed.items.length === 0 ? (
            <PullRequestEmpty />
          ) : (
            <div className="rounded-none border border-[#262626] bg-[#0F0F0F]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>PULL REQUEST</TableHead>
                    <TableHead>AUTHOR</TableHead>
                    <TableHead>BASE BRANCH</TableHead>
                    <TableHead>STATUS</TableHead>
                    <TableHead>LAST UPDATED</TableHead>
                    <TableHead className="text-right">ACTION</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>{rows}</TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stored Reviews Section */}
      {reviewedItems.length > 0 ? (
        <section className="space-y-4 pt-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF3D00] block">
              // STORED AI FEEDBACK
            </span>
            <h2 className="text-xl font-bold uppercase tracking-tight text-[#FAFAFA]">
              LATEST MULTI-ANGLE REVIEWS
            </h2>
            <p className="text-xs text-[#737373]">
              Stored AI review comments posted back to GitHub.
            </p>
          </div>
          <div className="space-y-4">
            {reviewedItems.slice(0, 5).map((item) => (
              <ReviewSnippet key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
