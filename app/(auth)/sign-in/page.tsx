import type { Metadata } from "next";
import Link from "next/link";

import { Highlight } from "@/components/ui/highlight";
import { PrismLogo } from "@/components/ui/prism-logo";
import { GithubSignInForm } from "@/features/auth/components/github-sign-in-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to PRism with your GitHub account.",
};

type SignInPageProps = {
  searchParams: Promise<{ callbackUrl?: string }>;
};

const SignInPage = async ({ searchParams }: SignInPageProps) => {
  const { callbackUrl } = await searchParams;

  return (
    <div className="flex w-full flex-col items-center gap-6 text-center">
      <Link href="/" aria-label="PRism home">
        <PrismLogo />
      </Link>
      <div className="space-y-2">
        <h1 className="text-2xl font-medium sm:text-3xl">Sign in to PRism</h1>
        <p className="text-muted-foreground">
          Use your GitHub account to get <Highlight>reviews on your pull requests</Highlight>.
        </p>
      </div>
      <GithubSignInForm callbackUrl={callbackUrl} />
      <p className="text-xs leading-relaxed text-muted-foreground">
        PRism asks only for the permissions it needs to comment on pull
        requests. Your code is never used for training.
      </p>
      <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-brand">
        Back to home
      </Link>
    </div>
  );
};

export default SignInPage;
