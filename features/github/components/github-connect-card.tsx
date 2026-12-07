"use client";

import { useState, useTransition } from "react";
import { ArrowSquareOut, GithubLogo, Plugs } from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { PageBody } from "@/features/dashboard/components/page-body";
import type { GithubInstallationStatus } from "@/features/dashboard/lib/types";
import { disconnectGithubApp } from "@/features/github/actions";
import { getGithubInstallUrl } from "@/features/github/utils/github-app";

type GithubConnectCardProps = {
  userId: string;
  installation: GithubInstallationStatus;
};

function ConnectedDetails({ accountLogin }: { accountLogin: string | null }) {
  return (
    <p className="text-sm leading-relaxed text-muted-foreground">
      PRism is installed for{" "}
      <span className="font-semibold text-foreground">@{accountLogin}</span>. New
      pull requests and commits are reviewed automatically and the comments are
      posted on GitHub.
    </p>
  );
}

function DisconnectedDetails() {
  return (
    <div className="space-y-3 text-sm text-muted-foreground">
      <p>Install the PRism GitHub App to get automatic reviews on your repositories.</p>
      <ul className="list-inside list-disc space-y-1">
        <li>Choose which public or private repositories to review</li>
        <li>Pull request events arrive as they happen</li>
        <li>Reviews and suggestions are posted as GitHub comments</li>
      </ul>
    </div>
  );
}

function ConnectedActions({ accountLogin }: { accountLogin: string | null }) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  return (
    <>
      <Button variant="destructive" onClick={() => setOpen(true)}>
        <Plugs />
        Disconnect GitHub App
      </Button>
      <ConfirmDialog
        open={open}
        title="Disconnect the GitHub App?"
        confirmLabel="Disconnect"
        busyLabel="Disconnecting…"
        cancelLabel="Keep connected"
        busy={pending}
        onConfirm={() => startTransition(() => disconnectGithubApp())}
        onCancel={() => setOpen(false)}
      >
        PRism removes its link to @{accountLogin} and stops reviewing new pull
        requests. You can connect again later.
      </ConfirmDialog>
    </>
  );
}

export function GithubConnectCard({ userId, installation }: GithubConnectCardProps) {
  const { connected, accountLogin } = installation;
  const installUrl = getGithubInstallUrl(userId);

  return (
    <PageBody>
      <Card className="max-w-2xl gap-5 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2">
            <GithubLogo className="size-5" aria-hidden />
            GitHub App
          </CardTitle>
          <Chip tone={connected ? "success" : "default"}>
            {connected ? "Connected" : "Not connected"}
          </Chip>
        </div>

        {connected ? <ConnectedDetails accountLogin={accountLogin} /> : <DisconnectedDetails />}

        <div className="flex flex-wrap gap-3">
          {connected ? (
            <ConnectedActions accountLogin={accountLogin} />
          ) : (
            <Button asChild variant="solid" iconRight={null}>
              <a href={installUrl}>
                Install the GitHub App
                <ArrowSquareOut className="size-4" aria-hidden />
              </a>
            </Button>
          )}
        </div>
      </Card>
    </PageBody>
  );
}
