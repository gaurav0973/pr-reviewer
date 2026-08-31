"use client";

import { ArrowSquareOut, GithubLogo, Plugs } from "@phosphor-icons/react";

import type { GithubInstallationStatus } from "@/features/dashboard/lib/types";
import {
  statusBadge,
  statusButtonClass,
} from "@/features/dashboard/lib/status-style";
import { getGithubInstallUrl } from "@/features/github/utils/github-app";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { disconnectGithubApp } from "@/features/github/actions";

type GithubConnectCardProps = {
  userId: string;
  installation: GithubInstallationStatus;
};

function ConnectedDetails({ accountLogin }: { accountLogin: string | null }) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-mono text-[#737373]">
        PRism is currently installed and active for{" "}
        <span className="font-bold text-green-400">
          @{accountLogin}
        </span>
        . The app listens to pull request webhooks and posts multi-angle review comments.
      </p>
      <div className="p-3 border border-[#262626] bg-[#0A0A0A] text-xs font-mono text-[#737373] space-y-1">
        <div className="flex items-center gap-1.5 text-[#FAFAFA]">
          <span className="size-1.5 bg-green-400" />
          <span className="uppercase">AUTOMATIC REVIEW DISPATCH</span>
        </div>
        <p>New pull requests and commits are evaluated against all 5 spectral review angles.</p>
      </div>
    </div>
  );
}

function DisconnectedDetails() {
  return (
    <div className="space-y-4">
      <p className="text-xs font-mono text-[#737373]">
        Authorize the PRism GitHub App to enable automated multi-angle code review on your repositories.
      </p>
      <ul className="list-inside list-disc space-y-1 text-xs font-mono text-[#737373]">
        <li>Select public or private repositories for AI reviews</li>
        <li>Receive real-time PR webhook events with zero data retention</li>
        <li>Post automated inline markdown reviews and actionable suggestions</li>
      </ul>
    </div>
  );
}

function ConnectedActions() {
  return (
    <form action={disconnectGithubApp}>
      <Button
        type="submit"
        variant="outline"
        className={statusButtonClass.danger}
      >
        <Plugs />
        Disconnect GitHub App
      </Button>
    </form>
  );
}

function DisconnectedActions({ installUrl }: { installUrl: string }) {
  return (
    <Button asChild className={statusButtonClass.success}>
      <a href={installUrl} className="flex items-center gap-2">
        <GithubLogo className="size-4" />
        Install PRism GitHub App
        <ArrowSquareOut className="size-3.5 opacity-80" />
      </a>
    </Button>
  );
}

function ConnectionDetails({
  connected,
  accountLogin,
}: {
  connected: boolean;
  accountLogin: string | null;
}) {
  if (connected) {
    return <ConnectedDetails accountLogin={accountLogin} />;
  }

  return <DisconnectedDetails />;
}

function ConnectionActions({
  connected,
  installUrl,
}: {
  connected: boolean;
  installUrl: string;
}) {
  if (connected) {
    return <ConnectedActions />;
  }

  return <DisconnectedActions installUrl={installUrl} />;
}

export function GithubConnectCard({
  userId,
  installation,
}: GithubConnectCardProps) {
  const { connected, accountLogin } = installation;
  const installUrl = getGithubInstallUrl(userId);

  let cardBorderClass = "border-[#262626]";
  let iconWrapperClass = "border-[#262626] bg-[#141414] text-[#737373]";
  let statusTone: "success" | "neutral" = "neutral";
  let statusLabel = "NOT CONNECTED";

  if (connected) {
    cardBorderClass = "border-green-500/30";
    iconWrapperClass =
      "border-green-500/40 bg-green-500/10 text-green-400";
    statusTone = "success";
    statusLabel = "CONNECTED";
  }

  return (
    <div className="flex flex-1 flex-col gap-6 p-6 lg:p-8 bg-[#0A0A0A]">
      <Card className={cn("max-w-2xl border bg-[#0F0F0F] p-6 space-y-6 relative", cardBorderClass)}>
        <div className="h-0.5 w-16 bg-[#FF3D00]" />

        <CardHeader className="p-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "flex size-10 items-center justify-center rounded-none border",
                  iconWrapperClass,
                )}
              >
                <GithubLogo className="size-5" />
              </span>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF3D00] block">
                  // INTEGRATION
                </span>
                <CardTitle className="text-lg font-bold uppercase tracking-tight text-[#FAFAFA]">
                  GITHUB APP
                </CardTitle>
                <CardDescription className="text-xs text-[#737373]">
                  Install the PRism review engine on your GitHub personal account or
                  organization.
                </CardDescription>
              </div>
            </div>
            <span className={statusBadge(statusTone)}>{statusLabel}</span>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <ConnectionDetails
            connected={connected}
            accountLogin={accountLogin}
          />
        </CardContent>

        <CardFooter className="p-0 flex flex-wrap gap-3 pt-2">
          <ConnectionActions connected={connected} installUrl={installUrl} />
        </CardFooter>
      </Card>
    </div>
  );
}
