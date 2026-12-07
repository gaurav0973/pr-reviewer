"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronsDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function HeroActions() {
  const { data: session } = authClient.useSession();

  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
      <Button asChild variant="solid" size="lg" iconRight={null}>
        <Link href={session?.user ? "/dashboard" : "/sign-in"}>
          {session?.user ? "Go to dashboard" : "Connect GitHub"}
          <ArrowUpRight className="-ml-1" aria-hidden />
        </Link>
      </Button>
      <Button asChild variant="outline" size="lg">
        <a href="#angles">
          See an example
          <ChevronsDown className="-ml-1" aria-hidden />
        </a>
      </Button>
    </div>
  );
}
