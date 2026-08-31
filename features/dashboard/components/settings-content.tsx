"use client";

import { format } from "date-fns";

import { UpgradeButton } from "@/features/billing/components/upgrade-button";

import type { UserSubscription } from "@/features/dashboard/lib/types";
import { PLAN_DETAILS } from "@/features/settings/lib/plan-details";

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SettingsProfile } from "@/features/settings/types";
import { UsageSummary } from "@/features/billing/server/usage";
import { statusBadge } from "../lib/status-style";
import { CancelSubscriptionButton } from "@/features/billing/components/cancel-subscription-button";
import {
  getDisplayName,
  getInitials,
} from "@/features/auth/components/user-menu";
import { Check } from "lucide-react";

type SettingsContentProps = {
  profile: SettingsProfile;
  subscription: UserSubscription;
  usage: UsageSummary;
};

function formatRenewalDate(renewsAt: string | null): string | null {
  if (!renewsAt) {
    return null;
  }

  return format(new Date(renewsAt), "MMMM d, yyyy");
}

function getSubscriptionStatusLabel(
  status: UserSubscription["status"],
): string {
  if (status === "active") {
    return "ACTIVE";
  }

  if (status === "trialing") {
    return "TRIALING";
  }

  return "CANCELED";
}

function ProfileTab({ profile }: { profile: SettingsProfile }) {
  const displayName = getDisplayName(profile);
  const initials = getInitials(profile);
  const memberSince = format(new Date(profile.memberSince), "MMMM d, yyyy");

  return (
    <Card className="border border-[#262626] bg-[#0F0F0F] p-6 space-y-6">
      <div className="h-0.5 w-12 bg-[#FF3D00]" />
      <CardHeader className="p-0 space-y-1">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF3D00] block">
          // ACCOUNT
        </span>
        <CardTitle className="text-xl font-bold uppercase tracking-tight text-[#FAFAFA]">
          USER PROFILE
        </CardTitle>
        <CardDescription className="text-xs text-[#737373]">
          Account credentials synced from your GitHub sign-in.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0 space-y-6">
        <div className="flex items-center gap-4">
          <Avatar size="lg" className="rounded-none border border-[#262626]">
            {profile.image ? (
              <AvatarImage src={profile.image} alt={displayName} className="rounded-none" />
            ) : null}
            <AvatarFallback className="rounded-none font-mono text-sm font-bold bg-[#141414] text-[#FAFAFA]">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-0.5">
            <p className="font-bold text-sm text-[#FAFAFA]">{displayName}</p>
            <p className="text-xs font-mono text-[#737373]">{profile.email}</p>
            <p className="text-[11px] font-mono text-[#737373]">
              Member since {memberSince}
            </p>
          </div>
        </div>

        <Separator className="bg-[#262626]" />

        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name" className="text-xs font-mono uppercase tracking-wider text-[#737373]">
              Display Name
            </Label>
            <Input id="name" defaultValue={profile.name} readOnly className="bg-[#141414]" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email" className="text-xs font-mono uppercase tracking-wider text-[#737373]">
              GitHub Email Address
            </Label>
            <Input
              id="email"
              type="email"
              defaultValue={profile.email}
              readOnly
              className="bg-[#141414]"
            />
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-0">
        <p className="text-[11px] font-mono text-[#737373]">
          Profile details are managed by GitHub OAuth. Update them in your GitHub
          account settings.
        </p>
      </CardFooter>
    </Card>
  );
}

function getUsageText(usage: UsageSummary): string {
  if (usage.limit === null) {
    return `${usage.used} reviews used this month (unlimited capacity)`;
  }

  return `${usage.used} / ${usage.limit} reviews used this month`;
}

function SubscriptionTab({
  subscription,
  usage,
}: {
  subscription: UserSubscription;
  usage: UsageSummary;
}) {
  const planDetails = PLAN_DETAILS[subscription.plan];
  const renewalDate = formatRenewalDate(subscription.renewsAt);
  const statusLabel = getSubscriptionStatusLabel(subscription.status);

  const isActive =
    subscription.status === "active" || subscription.status === "trialing";

  let cardBorderClass = "border-[#262626]";
  let badgeTone: "success" | "neutral" | "warning" | "info" | "danger" = "neutral";

  if (isActive && subscription.plan === "pro") {
    cardBorderClass = "border-[#FF3D00]";
    badgeTone = "info";
  }

  if (subscription.status === "canceled") {
    badgeTone = "warning";
  }

  return (
    <Card className={cn("border bg-[#0F0F0F] p-6 space-y-6", cardBorderClass)}>
      <div className="h-0.5 w-12 bg-[#FF3D00]" />
      <CardHeader className="p-0 space-y-1">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF3D00] block">
          // BILLING
        </span>
        <CardTitle className="text-xl font-bold uppercase tracking-tight text-[#FAFAFA]">
          SUBSCRIPTION & USAGE
        </CardTitle>
        <CardDescription className="text-xs text-[#737373]">
          Manage your AI code review allocation and Pro tier membership.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0 space-y-5">
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-4 border p-4 bg-[#141414]",
            isActive && subscription.plan === "pro"
              ? "border-[#FF3D00]/50"
              : "border-[#262626]",
          )}
        >
          <div className="space-y-1">
            <p className="font-bold text-sm text-[#FAFAFA] uppercase font-mono">
              {planDetails.label} PLAN
            </p>
            <p className="text-xs font-mono text-[#737373]">
              STATUS: <span className="text-[#FAFAFA] font-bold">{statusLabel}</span>
            </p>
            {renewalDate ? (
              <p className="text-xs font-mono text-[#737373]">
                RENEWS: {renewalDate}
              </p>
            ) : null}
          </div>
          <span className={statusBadge(badgeTone)}>{planDetails.label}</span>
        </div>

        <div className="p-3 border border-[#262626] bg-[#0A0A0A] space-y-1">
          <span className="text-[10px] font-mono uppercase text-[#737373] block">
            MONTHLY ALLOCATION USAGE
          </span>
          <p className="text-xs font-mono text-[#FAFAFA] font-bold">
            {getUsageText(usage)}
          </p>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono text-[#737373] uppercase tracking-wider block">
            INCLUDED FEATURES
          </span>
          <ul className="space-y-2 text-xs font-mono text-[#FAFAFA]">
            {planDetails.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <Check className="size-3.5 text-[#FF3D00]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
      <CardFooter className="p-0 flex flex-wrap gap-3 pt-2">
        {subscription.plan === "free" ? <UpgradeButton /> : null}
        {subscription.plan === "pro" ? (
          <CancelSubscriptionButton
            disabled={subscription.status === "canceled"}
          />
        ) : null}
      </CardFooter>
    </Card>
  );
}

export function SettingsContent({
  profile,
  subscription,
  usage,
}: SettingsContentProps) {
  return (
    <div className="flex flex-1 flex-col p-6 lg:p-8 bg-[#0A0A0A]">
      <Tabs defaultValue="profile" className="w-full max-w-2xl">
        <TabsList>
          <TabsTrigger value="profile">PROFILE</TabsTrigger>
          <TabsTrigger value="subscription">SUBSCRIPTION & BILLING</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6 space-y-6">
          <ProfileTab profile={profile} />
        </TabsContent>

        <TabsContent value="subscription" className="mt-6 space-y-6">
          <SubscriptionTab subscription={subscription} usage={usage} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
