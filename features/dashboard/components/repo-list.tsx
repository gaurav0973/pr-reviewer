"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { useEffect, useMemo, useRef, useState } from "react";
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
import { githubReposInfiniteQuery } from "@/features/github/lib/repos-query";
import { DashboardRepo } from "../lib/types";
import { statusBadge } from "../lib/status-style";
import { LockIcon, LockKeyOpenIcon, StarIcon } from "@phosphor-icons/react";
import SyncRepoButton from "@/features/repo-sync/components/sync-repo-button";

type Filter = "all" | "public" | "private";

export function RepoList() {
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPending,
    isError,
  } = useInfiniteQuery(githubReposInfiniteQuery);

  const loading = isPending && !data;

  const repos = useMemo(() => {
    if (!data) {
      return [];
    }

    const loaded = data.pages.flatMap((page) => page.repos);
    return [...loaded].sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
  }, [data]);

  const totalCount = data?.pages[0]?.totalCount ?? 0;

  const counts = {
    all: totalCount,
    public: repos.filter((repo) => repo.visibility === "public").length,
    private: repos.filter((repo) => repo.visibility === "private").length,
  };

  const visibleRepos = useMemo(() => {
    const query = search.toLowerCase();

    return repos.filter((repo) => {
      if (filter !== "all" && repo.visibility !== filter) {
        return false;
      }

      if (query && !repo.fullName.toLowerCase().includes(query)) {
        return false;
      }

      return true;
    });
  }, [repos, filter, search]);

  useEffect(() => {
    const element = loadMoreRef.current;

    if (!element || !hasNextPage || isFetchingNextPage) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          fetchNextPage();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  let footer: string | null = null;

  if (isFetchingNextPage) {
    footer = "LOADING MORE REPOSITORIES…";
  } else if (hasNextPage) {
    footer = `SHOWING ${repos.length} OF ${totalCount}`;
  } else if (repos.length > 0) {
    footer = `ALL ${repos.length} REPOSITORIES LOADED`;
  }

  let rows;

  if (loading) {
    rows = (
      <TableRow>
        <TableCell colSpan={7} className="text-center font-mono text-xs text-[#737373] py-12">
          FETCHING REPOSITORIES FROM GITHUB…
        </TableCell>
      </TableRow>
    );
  } else if (isError) {
    rows = (
      <TableRow>
        <TableCell colSpan={7} className="text-center font-mono text-xs text-destructive py-12">
          FAILED TO LOAD REPOSITORIES. PLEASE VERIFY GITHUB PERMISSIONS.
        </TableCell>
      </TableRow>
    );
  } else if (visibleRepos.length === 0) {
    rows = (
      <TableRow>
        <TableCell colSpan={7} className="text-center font-mono text-xs text-[#737373] py-12">
          NO REPOSITORIES MATCH CURRENT FILTER.
        </TableCell>
      </TableRow>
    );
  } else {
    rows = visibleRepos.map((repo) => <RepoRow key={repo.id} repo={repo} />);
  }

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 lg:p-8 bg-[#0A0A0A]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          value={filter}
          onValueChange={(value) => setFilter(value as Filter)}
        >
          <TabsList>
            <TabsTrigger value="all">ALL ({counts.all})</TabsTrigger>
            <TabsTrigger value="public">PUBLIC ({counts.public})</TabsTrigger>
            <TabsTrigger value="private">
              PRIVATE ({counts.private})
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <Input
          placeholder="SEARCH REPOSITORIES…"
          className="max-w-xs font-mono text-xs uppercase placeholder:normal-case"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="rounded-none border border-[#262626] bg-[#0F0F0F]">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>REPOSITORY</TableHead>
              <TableHead>VISIBILITY</TableHead>
              <TableHead>DEFAULT BRANCH</TableHead>
              <TableHead>PRIMARY LANGUAGE</TableHead>
              <TableHead className="text-right">STARS</TableHead>
              <TableHead className="text-right">LAST UPDATED</TableHead>
              <TableHead className="text-right">VECTOR SYNC</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>{rows}</TableBody>
        </Table>
      </div>

      <div
        ref={loadMoreRef}
        className="py-3 text-center text-xs font-mono text-[#737373]"
      >
        {footer}
      </div>
    </div>
  );
}

function RepoRow({ repo }: { repo: DashboardRepo }) {
  const tone = repo.visibility === "public" ? "info" : "warning";

  return (
    <TableRow className="hover:bg-[#141414] border-b border-[#262626]">
      <TableCell>
        <div className="flex flex-col">
          <span className="font-bold text-xs sm:text-sm text-[#FAFAFA]">{repo.name}</span>
          <span className="text-[11px] font-mono text-[#737373]">{repo.fullName}</span>
        </div>
      </TableCell>
      <TableCell>
        <span className={statusBadge(tone, "gap-1")}>
          {repo.visibility === "private" ? (
            <LockIcon className="size-3" />
          ) : (
            <LockKeyOpenIcon className="size-3" />
          )}
          {repo.visibility}
        </span>
      </TableCell>
      <TableCell className="font-mono text-xs text-[#737373]">
        {repo.defaultBranch}
      </TableCell>
      <TableCell className="font-mono text-xs text-[#FAFAFA]">{repo.language ?? "—"}</TableCell>
      <TableCell className="text-right">
        <span className="inline-flex items-center justify-end gap-1 font-mono text-xs text-[#737373]">
          <StarIcon className="size-3 text-amber-500" />
          {repo.stars}
        </span>
      </TableCell>
      <TableCell className="text-right font-mono text-xs text-[#737373]">
        {formatDistanceToNow(new Date(repo.updatedAt), { addSuffix: true })}
      </TableCell>
      <TableCell className="text-right">
        <SyncRepoButton
          repoFullName={repo.fullName}
          branch={repo.defaultBranch}
          syncStatus={repo.syncStatus ?? null}
        />
      </TableCell>
    </TableRow>
  );
}