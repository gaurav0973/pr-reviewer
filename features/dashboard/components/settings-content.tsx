"use client";

import { format } from "date-fns";

import { UpgradeButton } from "@/features/billing/components/upgrade-button";

import type { UserSubscription } from "@/features/dashboard/lib/types";
import { PLAN_DETAILS } from "@/features/settings/lib/plan-details";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardTitle } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { PageBody } from "@/features/dashboard/components/page-body";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SettingsProfile } from "@/features/settings/types";
import { UsageSummary } from "@/features/billing/server/usage";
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
    return "Active";
  }

  if (status === "trialing") {
    return "Trialing";
  }

  return "Canceled";
}

function ProfileTab({ profile }: { profile: SettingsProfile }) {
  const displayName = getDisplayName(profile);
  const initials = getInitials(profile);
  const memberSince = format(new Date(profile.memberSince), "MMMM d, yyyy");

  return (
    <Card className="gap-6 p-6">
      <div className="space-y-1">
        <CardTitle>Profile</CardTitle>
        <p className="text-sm text-muted-foreground">Synced from your GitHub sign-in.</p>
      </div>
      <div className="flex items-center gap-4">
        <Avatar size="lg">
          {profile.image ? <AvatarImage src={profile.image} alt={displayName} /> : null}
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 space-y-0.5">
          <p className="truncate text-sm font-semibold">{displayName}</p>
          <p className="truncate text-sm text-muted-foreground">{profile.email}</p>
          <p className="text-xs text-muted-foreground">Member since {memberSince}</p>
        </div>
      </div>

      <Separator />

      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="name">Display name</Label>
          <Input id="name" defaultValue={profile.name} readOnly />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">GitHub email address</Label>
          <Input id="email" type="email" defaultValue={profile.email} readOnly />
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        GitHub manages these details. Update them in your GitHub account settings.
      </p>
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

  const statusTone = subscription.status === "canceled" ? "warning" : "success";

  return (
    <Card className="gap-6 p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <CardTitle>{planDetails.label} plan</CardTitle>
          {renewalDate ? (
            <p className="text-sm text-muted-foreground">Renews {renewalDate}</p>
          ) : null}
        </div>
        <Chip tone={statusTone}>{statusLabel}</Chip>
      </div>

      <div className="space-y-1 border-y border-border py-4">
        <p className="text-sm text-muted-foreground">Usage this month</p>
        <p className="text-sm font-medium">{getUsageText(usage)}</p>
      </div>

      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">Included</p>
        <ul className="space-y-2 text-sm">
          {planDetails.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <Check className="size-4 shrink-0 text-green-700 dark:text-green-400" aria-hidden />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-3">
        {subscription.plan === "free" ? <UpgradeButton /> : null}
        {subscription.plan === "pro" ? (
          <CancelSubscriptionButton disabled={subscription.status === "canceled"} />
        ) : null}
      </div>
    </Card>
  );
}

export function SettingsContent({ profile, subscription, usage }: SettingsContentProps) {
  return (
    <PageBody>
      <Tabs defaultValue="profile" className="w-full max-w-2xl">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="subscription">Subscription and billing</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <ProfileTab profile={profile} />
        </TabsContent>
        <TabsContent value="subscription">
          <SubscriptionTab subscription={subscription} usage={usage} />
        </TabsContent>
      </Tabs>
    </PageBody>
  );
}
