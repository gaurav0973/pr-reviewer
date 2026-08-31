import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GithubSignInForm } from "@/features/auth/components/github-sign-in-form";
import { PrismLogo } from "@/components/ui/prism-logo";

export const metadata: Metadata = {
  title: "Sign in · PRism",
  description: "Sign in to PRism with your GitHub account.",
};

type SignInPageProps = {
  searchParams: Promise<{ callbackUrl?: string }>;
};

const SignInPage = async ({ searchParams }: SignInPageProps) => {
  const { callbackUrl } = await searchParams;

  return (
    <div className="w-full space-y-6">
      <Card className="border border-[#262626] bg-[#0F0F0F] p-2 relative overflow-hidden">
        {/* Accent top indicator */}
        <div className="h-1 w-20 bg-[#FF3D00]" />

        <CardHeader className="space-y-4 pt-6 text-center items-center">
          <Link href="/">
            <PrismLogo size="lg" showTagline={false} />
          </Link>

          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF3D00]">
              [AUTHENTICATION]
            </span>
            <CardTitle className="text-2xl font-black uppercase tracking-tight text-[#FAFAFA]">
              ACCESS PRISM
            </CardTitle>
            <CardDescription className="text-xs text-[#737373] max-w-xs mx-auto">
              Authenticate via GitHub to access repository syncing, webhook
              monitoring, and multi-angle AI reviews.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-6 pt-2 pb-6">
          <div className="space-y-4">
            <GithubSignInForm callbackUrl={callbackUrl} />

            <div className="p-3 border border-[#262626] bg-[#0A0A0A] text-[11px] font-mono text-[#737373] space-y-1">
              <div className="flex items-center gap-1.5 text-[#FAFAFA]">
                <span className="size-1.5 bg-[#FF3D00]" />
                <span className="uppercase">Zero Retention Guarantee</span>
              </div>
              <p className="leading-relaxed">
                PRism requests minimal read/write permissions for pull request
                comments only. Code is never stored or trained on.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="text-center text-xs font-mono text-[#737373]">
        <Link href="/" className="hover:text-[#FAFAFA] underline-animated-hover">
          ← Back to PRism Overview
        </Link>
      </div>
    </div>
  );
};

export default SignInPage;
