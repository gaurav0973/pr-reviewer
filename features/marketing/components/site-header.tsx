"use client";

import Link from "next/link";

import { Navbar } from "@/components/chaiui/navbar";
import { Button } from "@/components/ui/button";
import { PrismLogo } from "@/components/ui/prism-logo";
import { UserMenu } from "@/features/auth/components/user-menu";
import { authClient } from "@/lib/auth-client";

const LINKS = [
  { label: "Review angles", href: "#angles" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function SiteHeader() {
  const { data: session } = authClient.useSession();

  return (
    <Navbar
      layout="inline"
      logo={
        <Link href="/" aria-label="PRism home">
          <PrismLogo />
        </Link>
      }
      groups={LINKS}
      actions={
        session?.user ? (
          <>
            <Button asChild size="sm">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <UserMenu user={session.user} variant="compact" />
          </>
        ) : (
          <Button asChild size="sm">
            <Link href="/sign-in">Sign in</Link>
          </Button>
        )
      }
    />
  );
}
