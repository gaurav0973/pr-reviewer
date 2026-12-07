"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { useEffect, useMemo, useRef, useState } from "react";
import { Chip } from "@/components/ui/chip";
import { SearchInput } from "@/components/ui/search-input";
import { Segmented } from "@/components/ui/segmented";
import { PageBody } from "./page-body";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { githubReposInfiniteQuery } from "@/features/github/lib/repos-query";
import { DashboardRepo } from "../lib/types";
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
    footer = "Loading more repositories…";
  } else if (hasNextPage) {
    footer = `Showing ${repos.length} of ${totalCount}`;
  } else if (repos.length > 0) {
    footer = `All ${repos.length} repositories loaded`;
  }

  let rows;

  if (loading) {
    rows = (
      <TableRow>
        <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
          Fetching repositories from GitHub…
        </TableCell>
      </TableRow>
    );
  } else if (isError) {
    rows = (
      <TableRow>
        <TableCell colSpan={7} className="text-center py-12 text-destructive">
          Could not load repositories. Check the GitHub App permissions.
        </TableCell>
      </TableRow>
    );
  } else if (visibleRepos.length === 0) {
    rows = (
      <TableRow>
        <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
          No repositories match this filter.
        </TableCell>
      </TableRow>
    );
  } else {
    rows = visibleRepos.map((repo) => <RepoRow key={repo.id} repo={repo} />);
  }

  return (
    <PageBody className="gap-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Segmented
          label="Filter by visibility"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: `All (${counts.all})` },
            { value: "public", label: `Public (${counts.public})` },
            { value: "private", label: `Private (${counts.private})` },
          ]}
        />
        <SearchInput
          aria-label="Search repositories"
          placeholder="Search repositories"
          wrapperClassName="sm:w-64"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Repository</TableHead>
            <TableHead>Visibility</TableHead>
            <TableHead>Default branch</TableHead>
            <TableHead>Language</TableHead>
            <TableHead className="text-right">Stars</TableHead>
            <TableHead className="text-right">Last updated</TableHead>
            <TableHead className="text-right">Sync</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>{rows}</TableBody>
      </Table>

      <div ref={loadMoreRef} className="py-3 text-center text-sm text-muted-foreground">
        {footer}
      </div>
    </PageBody>
  );
}

function RepoRow({ repo }: { repo: DashboardRepo }) {
  return (
    <TableRow>
      <TableCell>
        <div className="flex flex-col">
          <span className="font-semibold">{repo.name}</span>
          <span className="text-xs text-muted-foreground">{repo.fullName}</span>
        </div>
      </TableCell>
      <TableCell>
        <Chip className="capitalize">
          {repo.visibility === "private" ? (
            <LockIcon className="size-3" aria-hidden />
          ) : (
            <LockKeyOpenIcon className="size-3" aria-hidden />
          )}
          {repo.visibility}
        </Chip>
      </TableCell>
      <TableCell className="font-mono text-xs text-muted-foreground">{repo.defaultBranch}</TableCell>
      <TableCell>{repo.language ?? "-"}</TableCell>
      <TableCell className="text-right">
        <span className="inline-flex items-center gap-1 text-muted-foreground">
          <StarIcon className="size-3" aria-hidden />
          {repo.stars}
        </span>
      </TableCell>
      <TableCell className="text-right whitespace-nowrap text-muted-foreground">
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
