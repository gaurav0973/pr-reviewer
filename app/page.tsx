"use client";

import React, { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { UserMenuWithSession } from "@/features/auth/components/user-menu";
import { PrismLogo, PrismIcon } from "@/components/ui/prism-logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
  Check,
  Plus,
  Minus,
  FileCode2,
  Terminal,
  Cpu,
  Lock,
  GitPullRequest,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Binary,
  Compass,
} from "lucide-react";

export default function Home() {
  const { data: session } = authClient.useSession();
  const [activeAngleIndex, setActiveAngleIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const angles = [
    {
      id: "01",
      name: "Security & Vulnerabilities",
      tag: "CVE & SECRETS",
      description:
        "Detects leaked secrets, SQL injection vectors, SSRF vulnerabilities, unsafe deserialization, and OWASP Top 10 risks with zero false-positive tolerance.",
      exampleFile: "src/auth/jwt-verifier.ts",
      findings: [
        {
          type: "critical",
          line: 42,
          issue: "Potential timing attack on HMAC signature verification",
          suggestion: "Use crypto.timingSafeEqual() instead of === operator",
        },
        {
          type: "warning",
          line: 88,
          issue: "Bearer token logged to standard output",
          suggestion: "Redact auth headers before writing to log streams",
        },
      ],
      color: "#FF3D00",
    },
    {
      id: "02",
      name: "Algorithmic Performance",
      tag: "LATENCY & N+1",
      description:
        "Pinpoints unindexed database queries, O(n²) loops, unbounded memory buffers, and blocking operations in critical asynchronous paths.",
      exampleFile: "src/services/billing-calculator.ts",
      findings: [
        {
          type: "critical",
          line: 114,
          issue: "N+1 query pattern detected inside user loop",
          suggestion: "Batch fetch with Prisma include or findMany in array",
        },
        {
          type: "warning",
          line: 165,
          issue: "Unbounded array accumulator can exceed heap limits",
          suggestion: "Stream results in chunks of 500 records",
        },
      ],
      color: "#FF3D00",
    },
    {
      id: "03",
      name: "System Architecture",
      tag: "SOLID & COUPLING",
      description:
        "Audits module coupling, circular dependencies, violation of single responsibility, leaky abstractions, and interface contract breakage.",
      exampleFile: "src/domain/repo-sync.ts",
      findings: [
        {
          type: "warning",
          line: 23,
          issue: "Tight coupling: domain model directly instantiates DB client",
          suggestion: "Inject repository dependency via constructor or provider",
        },
        {
          type: "info",
          line: 74,
          issue: "Cross-boundary domain event missing idempotency key",
          suggestion: "Pass deterministic event ID to Inngest step function",
        },
      ],
      color: "#FF3D00",
    },
    {
      id: "04",
      name: "Code Quality & Style",
      tag: "SYNTAX & IDIOMS",
      description:
        "Enforces strict typing, edge case handling, clean async/await patterns, descriptive naming conventions, and idiomatic ecosystem best practices.",
      exampleFile: "src/features/reviews/parser.ts",
      findings: [
        {
          type: "warning",
          line: 39,
          issue: "Implicit any returned on unhandled JSON parse exception",
          suggestion: "Wrap in Result<T, Error> and validate with Zod schema",
        },
        {
          type: "info",
          line: 52,
          issue: "Redundant Promise.resolve in async handler",
          suggestion: "Return value directly or simplify promise chain",
        },
      ],
      color: "#FF3D00",
    },
    {
      id: "05",
      name: "Test & Maintainability",
      tag: "COVERAGE & REGRESSION",
      description:
        "Analyzes whether new logic paths have test coverage, verifies assertions are non-trivial, and flags regressions before merging.",
      exampleFile: "src/tests/pull-request.test.ts",
      findings: [
        {
          type: "warning",
          line: 19,
          issue: "Error branch at line 67 in implementation is unexercised",
          suggestion: "Add unit test for GitHub rate-limit 429 response",
        },
        {
          type: "info",
          line: 45,
          issue: "Test mock is not reset between test iterations",
          suggestion: "Call vi.clearAllMocks() in beforeEach hook",
        },
      ],
      color: "#FF3D00",
    },
  ];

  const faqs = [
    {
      question: "How does PRism review pull requests from 'every angle'?",
      answer:
        "Just as an optical prism separates white light into its spectral colors, PRism deconstructs code into 5 distinct orthogonal planes: Security & Vulnerabilities, Performance & Complexity, Architecture & Modularity, Quality & Idioms, and Test Coverage. Each plane is evaluated independently using deep contextual reasoning before being compiled into unified feedback.",
    },
    {
      question: "Does PRism train on our proprietary code?",
      answer:
        "Never. All code parsing and AI inference requests use strict enterprise zero-data-retention APIs. Your code is processed entirely in memory, indexed ephemerally into vector embeddings for repository context, and never stored or used to train public or private models.",
    },
    {
      question: "How is PRism installed on our GitHub repositories?",
      answer:
        "PRism operates as an official GitHub App. With a single click, you authorize PRism for selected public or private repositories. PRism automatically listens to pull request webhooks and posts concise, actionable markdown review comments directly on your PRs.",
    },
    {
      question: "Can we configure custom rules and team conventions?",
      answer:
        "Yes. PRism indexes your repository's existing codebase style, tsconfig, ESLint rules, and architecture conventions to ensure suggestions adhere to your team's specific standards without noise.",
    },
    {
      question: "What happens if our pull requests are very large?",
      answer:
        "PRism features an intelligent semantic chunking engine. It breaks down large diffs by dependency graph, preserves call stack context, and reviews complex multi-file pull requests without exceeding context windows or dropping crucial context.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#0A0A0A] text-[#FAFAFA]">
      {/* Top Ticker Bar */}
      <div className="border-b border-[#262626] bg-[#0A0A0A] px-4 py-2 text-xs font-mono">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#FF3D00]">
              <span className="size-2 bg-[#FF3D00] animate-pulse" />
              SPECTRAL REVIEW ENGINE
            </span>
            <span className="text-[#262626]">/</span>
            <span className="text-[#737373] hidden sm:inline">
              ALL REVIEWS STRICTLY 0-DATA-RETENTION
            </span>
          </div>
          <div className="flex items-center gap-4 text-[#737373]">
            <span>SYSTEM: ONLINE</span>
            <span className="text-[#262626]">/</span>
            <span>GITHUB APP READY</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="border-b border-[#262626] px-6 py-4 sticky top-0 bg-[#0A0A0A]/95 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="group">
            <PrismLogo size="md" showTagline={false} />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-wider text-[#737373]">
            <a
              href="#spectrum"
              className="hover:text-[#FAFAFA] transition-colors underline-animated-hover py-1"
            >
              The Spectrum
            </a>
            <a
              href="#features"
              className="hover:text-[#FAFAFA] transition-colors underline-animated-hover py-1"
            >
              Engine
            </a>
            <a
              href="#how-it-works"
              className="hover:text-[#FAFAFA] transition-colors underline-animated-hover py-1"
            >
              Workflow
            </a>
            <a
              href="#pricing"
              className="hover:text-[#FAFAFA] transition-colors underline-animated-hover py-1"
            >
              Pricing
            </a>
            <a
              href="#faq"
              className="hover:text-[#FAFAFA] transition-colors underline-animated-hover py-1"
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-4">
            {session?.user ? (
              <div className="flex items-center gap-3">
                <Link href="/dashboard">
                  <Button size="sm" variant="default">
                    Dashboard
                    <ArrowRight className="size-3.5" />
                  </Button>
                </Link>
                <UserMenuWithSession variant="compact" />
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/sign-in">
                  <Button size="sm" variant="outline">
                    Sign In
                  </Button>
                </Link>
                <Link href="/sign-in">
                  <Button size="sm" variant="default">
                    Get Started
                    <ArrowRight className="size-3.5" />
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center">
        {/* HERO SECTION */}
        <section className="w-full border-b border-[#262626] relative overflow-hidden py-24 sm:py-32 lg:py-40 px-6">
          {/* Subtle Background Typography Watermark */}
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.03] text-[20vw] font-black uppercase leading-none tracking-tighter"
            aria-hidden="true"
          >
            PRISM
          </div>

          <div className="max-w-7xl mx-auto space-y-12 relative z-10">
            {/* Top Tag */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-widest border border-[#FF3D00] bg-[#FF3D00]/10 text-[#FF3D00]">
                AI PULL REQUEST INTELLIGENCE
              </span>
              <span className="text-xs font-mono text-[#737373] tracking-widest uppercase">
                // FULL-SPECTRUM REVIEWS
              </span>
            </div>

            {/* Massive Display Headline */}
            <div className="space-y-6 max-w-5xl">
              <h1 className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-black uppercase tracking-[-0.05em] leading-[0.9] text-[#FAFAFA]">
                REVIEWS FROM{" "}
                <span className="text-[#FF3D00] block sm:inline">
                  EVERY ANGLE.
                </span>
              </h1>

              <p className="text-lg sm:text-xl lg:text-2xl text-[#737373] font-light max-w-3xl leading-snug">
                PRism refracts your pull requests across security, performance,
                architecture, quality, and maintainability. Catch regressions before
                they ship, maintain strict code hygiene, and accelerate your
                engineering cycle.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              {session?.user ? (
                <Link href="/dashboard">
                  <Button size="lg" variant="default" className="w-full sm:w-auto">
                    Go to Workspace
                    <ArrowRight className="size-4" />
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/sign-in">
                    <Button size="lg" variant="default" className="w-full sm:w-auto">
                      Connect GitHub Account
                      <ArrowRight className="size-4" />
                    </Button>
                  </Link>
                  <a href="#spectrum">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto"
                    >
                      Inspect Spectrum
                    </Button>
                  </a>
                </>
              )}
            </div>

            {/* Live Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16 border-t border-[#262626]">
              <div className="space-y-1">
                <span className="text-xs font-mono text-[#737373] uppercase tracking-wider block">
                  // REVIEWS GENERATED
                </span>
                <span className="text-4xl sm:text-5xl font-black font-mono text-[#FAFAFA] tracking-tight">
                  10,000+
                </span>
                <p className="text-xs text-[#737373]">
                  Across open & private repos
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-mono text-[#737373] uppercase tracking-wider block">
                  // ACCURACY RATE
                </span>
                <span className="text-4xl sm:text-5xl font-black font-mono text-[#FF3D00] tracking-tight">
                  99.4%
                </span>
                <p className="text-xs text-[#737373]">
                  High signal-to-noise ratio
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-mono text-[#737373] uppercase tracking-wider block">
                  // AVG LATENCY
                </span>
                <span className="text-4xl sm:text-5xl font-black font-mono text-[#FAFAFA] tracking-tight">
                  &lt; 4.2s
                </span>
                <p className="text-xs text-[#737373]">
                  Instant review post on PR
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-mono text-[#737373] uppercase tracking-wider block">
                  // COVERAGE
                </span>
                <span className="text-4xl sm:text-5xl font-black font-mono text-[#FAFAFA] tracking-tight">
                  5-ANGLES
                </span>
                <p className="text-xs text-[#737373]">
                  Security, Speed, Architecture
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* THE SPECTRUM SECTION (INTERACTIVE MULTI-ANGLE SHOWCASE) */}
        <section
          id="spectrum"
          className="w-full border-b border-[#262626] py-24 sm:py-32 px-6 bg-[#0A0A0A]"
        >
          <div className="max-w-7xl mx-auto space-y-16">
            {/* Section Header */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="h-1 w-12 bg-[#FF3D00]" />
                <span className="text-xs font-mono tracking-widest uppercase text-[#FF3D00]">
                  THE 5-PLANE SPECTRUM
                </span>
              </div>
              <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-[#FAFAFA]">
                HOW PRISM DECONSTRUCTS CODE
              </h2>
              <p className="text-base text-[#737373] max-w-2xl">
                Single-pass reviews miss nuance. PRism evaluates your pull requests
                across five distinct architectural dimensions simultaneously.
              </p>
            </div>

            {/* Interactive Angle Switcher */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Selector List */}
              <div className="lg:col-span-5 flex flex-col divide-y divide-[#262626] border border-[#262626] bg-[#0F0F0F]">
                {angles.map((angle, idx) => {
                  const isActive = activeAngleIndex === idx;
                  return (
                    <button
                      key={angle.id}
                      onClick={() => setActiveAngleIndex(idx)}
                      className={`p-6 text-left transition-all duration-150 relative ${
                        isActive
                          ? "bg-[#141414] text-[#FAFAFA]"
                          : "hover:bg-[#121212] text-[#737373]"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute left-0 top-0 bottom-0 w-1 bg-[#FF3D00]" />
                      )}
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono text-[#FF3D00] font-bold">
                          [ANGLE {angle.id}]
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 border border-[#262626] uppercase">
                          {angle.tag}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold tracking-tight text-[#FAFAFA] mb-1">
                        {angle.name}
                      </h3>
                      <p className="text-xs text-[#737373] leading-relaxed line-clamp-2">
                        {angle.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Right Interactive Angle Inspector Card */}
              <div className="lg:col-span-7 border border-[#262626] bg-[#0F0F0F] p-8 space-y-6 relative">
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                  <span className="text-7xl font-black font-mono">
                    {angles[activeAngleIndex].id}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#FF3D00]">
                    <PrismIcon className="size-4" />
                    <span>ACTIVE SPECTRUM INSPECTION</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#FAFAFA]">
                    {angles[activeAngleIndex].name}
                  </h3>
                  <p className="text-sm text-[#737373] leading-relaxed">
                    {angles[activeAngleIndex].description}
                  </p>
                </div>

                {/* Simulated Review Output */}
                <div className="border border-[#262626] bg-[#0A0A0A] p-4 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#262626] pb-3 text-xs font-mono text-[#737373]">
                    <div className="flex items-center gap-2">
                      <FileCode2 className="size-4 text-[#FF3D00]" />
                      <span className="text-[#FAFAFA]">
                        {angles[activeAngleIndex].exampleFile}
                      </span>
                    </div>
                    <span className="text-[10px] px-1.5 py-0.5 border border-[#262626] uppercase text-[#FF3D00]">
                      PRISM ANNOTATION
                    </span>
                  </div>

                  <div className="space-y-3">
                    {angles[activeAngleIndex].findings.map((item, fIdx) => (
                      <div
                        key={fIdx}
                        className="p-3 border border-[#262626] bg-[#121212] space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {item.type === "critical" ? (
                              <AlertTriangle className="size-3.5 text-[#FF3D00]" />
                            ) : item.type === "warning" ? (
                              <Flame className="size-3.5 text-amber-400" />
                            ) : (
                              <CheckCircle2 className="size-3.5 text-blue-400" />
                            )}
                            <span className="text-xs font-mono text-[#FAFAFA] font-medium">
                              Line {item.line}: {item.issue}
                            </span>
                          </div>
                          <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 bg-[#1A1A1A] text-[#737373]">
                            {item.type}
                          </span>
                        </div>
                        <div className="text-xs font-mono text-[#737373] pl-5">
                          <span className="text-[#FF3D00]">&gt; FIX:</span>{" "}
                          {item.suggestion}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs font-mono text-[#737373]">
                  <span>ZERO FALSE POSITIVE HEURISTICS</span>
                  <Link
                    href="/sign-in"
                    className="text-[#FF3D00] hover:underline underline-offset-4 flex items-center gap-1 font-semibold"
                  >
                    RUN ON YOUR CODEBASE <ArrowRight className="size-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EDITORIAL SERIF STATEMENT */}
        <section className="w-full border-b border-[#262626] py-24 px-6 bg-[#0F0F0F] relative">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF3D00]">
              // MANIFESTO
            </span>
            <blockquote
              className="text-2xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#FAFAFA] italic"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              “Code review without comprehensive multi-angle analysis is just
              proofreading. PRism gives every pull request the scrutiny of a
              principal architect.”
            </blockquote>
            <p className="text-xs font-mono text-[#737373] tracking-widest uppercase">
              PRISM RESEARCH LABS • AUTONOMOUS VERIFICATION ENGINE
            </p>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section
          id="features"
          className="w-full border-b border-[#262626] py-24 sm:py-32 px-6 bg-[#0A0A0A]"
        >
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="h-1 w-12 bg-[#FF3D00]" />
                <span className="text-xs font-mono tracking-widest uppercase text-[#FF3D00]">
                  SYSTEM ARCHITECTURE
                </span>
              </div>
              <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-[#FAFAFA]">
                ENGINEERED FOR SCALE & RIGOR
              </h2>
              <p className="text-base text-[#737373] max-w-2xl">
                Every component is built for speed, safety, and deep contextual
                understanding of large repositories.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Card 1 */}
              <div className="border border-[#262626] bg-[#0F0F0F] p-8 space-y-4 hover:border-[#FF3D00] transition-colors relative group">
                <div className="h-1 w-16 bg-[#FF3D00]" />
                <span className="text-xs font-mono text-[#737373] uppercase tracking-widest block">
                  01 // WEBHOOK PIPELINE
                </span>
                <h3 className="text-xl font-bold text-[#FAFAFA]">
                  Instant GitHub Synchronization
                </h3>
                <p className="text-sm text-[#737373] leading-relaxed">
                  Seamlessly hooks into GitHub PR lifecycle events. Reviews
                  trigger autonomously the second a PR is opened or updated with
                  new commits.
                </p>
              </div>

              {/* Card 2 */}
              <div className="border border-[#262626] bg-[#0F0F0F] p-8 space-y-4 hover:border-[#FF3D00] transition-colors relative group">
                <div className="h-1 w-16 bg-[#FF3D00]" />
                <span className="text-xs font-mono text-[#737373] uppercase tracking-widest block">
                  02 // VECTOR REPO MEMORY
                </span>
                <h3 className="text-xl font-bold text-[#FAFAFA]">
                  Full-Tree Semantic Context
                </h3>
                <p className="text-sm text-[#737373] leading-relaxed">
                  Indexed with Pinecone vector embeddings. PRism doesn&apos;t just
                  read the raw diff—it understands how changes ripple across your
                  entire repository.
                </p>
              </div>

              {/* Card 3 */}
              <div className="border border-[#262626] bg-[#0F0F0F] p-8 space-y-4 hover:border-[#FF3D00] transition-colors relative group">
                <div className="h-1 w-16 bg-[#FF3D00]" />
                <span className="text-xs font-mono text-[#737373] uppercase tracking-widest block">
                  03 // MULTI-MODEL REASONING
                </span>
                <h3 className="text-xl font-bold text-[#FAFAFA]">
                  Deep Chain-of-Thought Audits
                </h3>
                <p className="text-sm text-[#737373] leading-relaxed">
                  Leverages state-of-the-art reasoning models to simulate
                  execution branches, verify edge conditions, and detect subtle race
                  conditions.
                </p>
              </div>

              {/* Card 4 */}
              <div className="border border-[#262626] bg-[#0F0F0F] p-8 space-y-4 hover:border-[#FF3D00] transition-colors relative group">
                <div className="h-1 w-16 bg-[#FF3D00]" />
                <span className="text-xs font-mono text-[#737373] uppercase tracking-widest block">
                  04 // ACTIONABLE PR COMMENTS
                </span>
                <h3 className="text-xl font-bold text-[#FAFAFA]">
                  Direct GitHub Inline Annotations
                </h3>
                <p className="text-sm text-[#737373] leading-relaxed">
                  Feedback is formatted directly into GitHub markdown tables with
                  clear rationale and copy-paste ready code replacement snippets.
                </p>
              </div>

              {/* Card 5 */}
              <div className="border border-[#262626] bg-[#0F0F0F] p-8 space-y-4 hover:border-[#FF3D00] transition-colors relative group">
                <div className="h-1 w-16 bg-[#FF3D00]" />
                <span className="text-xs font-mono text-[#737373] uppercase tracking-widest block">
                  05 // WORKFLOW ORCHESTRATION
                </span>
                <h3 className="text-xl font-bold text-[#FAFAFA]">
                  Inngest Background Durability
                </h3>
                <p className="text-sm text-[#737373] leading-relaxed">
                  Never drops a review. Built with durable step functions,
                  automatic backoff retries, and strict concurrency controls.
                </p>
              </div>

              {/* Card 6 */}
              <div className="border border-[#262626] bg-[#0F0F0F] p-8 space-y-4 hover:border-[#FF3D00] transition-colors relative group">
                <div className="h-1 w-16 bg-[#FF3D00]" />
                <span className="text-xs font-mono text-[#737373] uppercase tracking-widest block">
                  06 // ZERO RETENTION SECURITY
                </span>
                <h3 className="text-xl font-bold text-[#FAFAFA]">
                  Ephemeral Processing Boundary
                </h3>
                <p className="text-sm text-[#737373] leading-relaxed">
                  Zero training on your intellectual property. Repositories remain
                  strictly private, with minimal scoped OAuth tokens.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS (NUMBERED 4-STEP TIMELINE) */}
        <section
          id="how-it-works"
          className="w-full border-b border-[#262626] py-24 sm:py-32 px-6 bg-[#0F0F0F]"
        >
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="h-1 w-12 bg-[#FF3D00]" />
                <span className="text-xs font-mono tracking-widest uppercase text-[#FF3D00]">
                  WORKFLOW
                </span>
              </div>
              <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-[#FAFAFA]">
                FROM PUSH TO PRISM IN SECONDS
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Step 1 */}
              <div className="border-t-2 border-[#FF3D00] pt-6 space-y-3">
                <span className="text-3xl font-black font-mono text-[#FF3D00]">
                  01
                </span>
                <h3 className="text-lg font-bold text-[#FAFAFA]">
                  Connect GitHub App
                </h3>
                <p className="text-xs text-[#737373] leading-relaxed">
                  Install the official PRism GitHub App on your personal account or
                  organization in one click.
                </p>
              </div>

              {/* Step 2 */}
              <div className="border-t-2 border-[#262626] hover:border-[#FF3D00] transition-colors pt-6 space-y-3">
                <span className="text-3xl font-black font-mono text-[#FAFAFA]">
                  02
                </span>
                <h3 className="text-lg font-bold text-[#FAFAFA]">
                  Sync Codebase Tree
                </h3>
                <p className="text-xs text-[#737373] leading-relaxed">
                  PRism builds a lightweight semantic index of your repository so
                  it understands your existing design patterns.
                </p>
              </div>

              {/* Step 3 */}
              <div className="border-t-2 border-[#262626] hover:border-[#FF3D00] transition-colors pt-6 space-y-3">
                <span className="text-3xl font-black font-mono text-[#FAFAFA]">
                  03
                </span>
                <h3 className="text-lg font-bold text-[#FAFAFA]">
                  Developer Opens PR
                </h3>
                <p className="text-xs text-[#737373] leading-relaxed">
                  A PR webhook fires instantly. PRism chunks the diff and
                  dispatches multi-angle reasoning agents.
                </p>
              </div>

              {/* Step 4 */}
              <div className="border-t-2 border-[#262626] hover:border-[#FF3D00] transition-colors pt-6 space-y-3">
                <span className="text-3xl font-black font-mono text-[#FAFAFA]">
                  04
                </span>
                <h3 className="text-lg font-bold text-[#FAFAFA]">
                  Multi-Angle Review Posted
                </h3>
                <p className="text-xs text-[#737373] leading-relaxed">
                  Within seconds, a detailed breakdown of security, performance,
                  and quality findings is commented on GitHub.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING SECTION */}
        <section
          id="pricing"
          className="w-full border-b border-[#262626] py-24 sm:py-32 px-6 bg-[#0A0A0A]"
        >
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="space-y-4 text-center max-w-2xl mx-auto">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF3D00]">
                // PRICING
              </span>
              <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-[#FAFAFA]">
                PREDICTABLE PLANS FOR TEAMS
              </h2>
              <p className="text-sm text-[#737373]">
                Start free on your repositories or upgrade to Pro for
                unlimited AI code review capacity via Razorpay.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Free Tier */}
              <div className="border border-[#262626] bg-[#0F0F0F] p-8 sm:p-10 space-y-8">
                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#737373] uppercase tracking-widest">
                    FREE TIER
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-black font-mono text-[#FAFAFA]">
                      ₹0
                    </span>
                    <span className="text-xs font-mono text-[#737373]">
                      / month
                    </span>
                  </div>
                  <p className="text-xs text-[#737373]">
                    Essential multi-angle review capacity for individual developers.
                  </p>
                </div>

                <div className="space-y-3 text-xs font-mono text-[#FAFAFA] border-t border-[#262626] pt-6">
                  <div className="flex items-center gap-2">
                    <Check className="size-4 text-[#FF3D00]" />
                    <span>Up to 5 AI reviews per month</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="size-4 text-[#FF3D00]" />
                    <span>Public and private repositories only</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="size-4 text-[#FF3D00]" />
                    <span>All 5 spectral review angles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="size-4 text-[#FF3D00]" />
                    <span>Community support</span>
                  </div>
                </div>

                <Link href="/sign-in" className="block">
                  <Button variant="outline" className="w-full">
                    Get Started Free
                  </Button>
                </Link>
              </div>

              {/* Pro Tier (Highlighted) */}
              <div className="border-2 border-[#FF3D00] bg-[#0F0F0F] p-8 sm:p-10 space-y-8 relative">
                <div className="absolute top-0 right-0 bg-[#FF3D00] text-black text-[10px] font-mono font-bold px-3 py-1 uppercase tracking-wider">
                  RECOMMENDED
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#FF3D00] uppercase tracking-widest">
                    PRO TIER
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-black font-mono text-[#FAFAFA]">
                      ₹999
                    </span>
                    <span className="text-xs font-mono text-[#737373]">
                      / month
                    </span>
                  </div>
                  <p className="text-xs text-[#737373]">
                    For active repositories requiring continuous multi-angle review coverage.
                  </p>
                </div>

                <div className="space-y-3 text-xs font-mono text-[#FAFAFA] border-t border-[#262626] pt-6">
                  <div className="flex items-center gap-2">
                    <Check className="size-4 text-[#FF3D00]" />
                    <span className="font-bold">Unlimited AI reviews on connected repos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="size-4 text-[#FF3D00]" />
                    <span>Public and private repository support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="size-4 text-[#FF3D00]" />
                    <span>Pinecone vector repository sync</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="size-4 text-[#FF3D00]" />
                    <span>Priority dedicated review queue & support</span>
                  </div>
                </div>

                <Link href="/sign-in" className="block">
                  <Button variant="default" className="w-full">
                    Upgrade to Pro
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section
          id="faq"
          className="w-full border-b border-[#262626] py-24 sm:py-32 px-6 bg-[#0F0F0F]"
        >
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF3D00]">
                // QUESTIONS
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#FAFAFA]">
                FREQUENTLY ASKED
              </h2>
            </div>

            <div className="divide-y divide-[#262626] border-y border-[#262626]">
              {faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={index} className="py-6">
                    <button
                      onClick={() =>
                        setOpenFaqIndex(isOpen ? null : index)
                      }
                      className="w-full flex items-center justify-between text-left gap-4 group"
                    >
                      <span className="text-base sm:text-lg font-bold text-[#FAFAFA] group-hover:text-[#FF3D00] transition-colors">
                        {faq.question}
                      </span>
                      <span className="shrink-0 p-1 border border-[#262626] text-[#737373] group-hover:text-[#FAFAFA] group-hover:border-[#FAFAFA] transition-colors">
                        {isOpen ? (
                          <Minus className="size-4" />
                        ) : (
                          <Plus className="size-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pt-4 text-sm text-[#737373] leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FINAL POSTER CTA */}
        <section className="w-full py-28 sm:py-36 px-6 bg-[#0A0A0A] relative overflow-hidden">
          <div className="max-w-5xl mx-auto border-2 border-[#FF3D00] bg-[#0F0F0F] p-8 sm:p-16 space-y-8 relative">
            <div className="h-1 w-24 bg-[#FF3D00]" />
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#FF3D00]">
                // READY TO UPGRADE CODE HYGIENE?
              </span>
              <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-[#FAFAFA] leading-tight">
                START REVIEWING WITH PRISM TODAY.
              </h2>
              <p className="text-base text-[#737373] max-w-xl">
                Connect your GitHub repository in 60 seconds and experience
                multi-angle pull request reviews on your very next pull request.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link href="/sign-in">
                <Button size="lg" variant="default" className="w-full sm:w-auto">
                  Install GitHub App Now
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="/sign-in">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  View Demo
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#262626] bg-[#0A0A0A] px-6 py-16 text-xs font-mono">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row items-start justify-between gap-8">
            <div className="space-y-4 max-w-sm">
              <PrismLogo size="lg" showTagline={true} />
              <p className="text-xs text-[#737373] leading-relaxed">
                AI that reviews your pull requests from every angle. Built with
                Next.js, Pinecone, Prisma, and Inngest.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-[#737373]">
              <div className="space-y-3">
                <span className="text-[#FAFAFA] font-bold uppercase tracking-wider block">
                  SPECTRUM
                </span>
                <ul className="space-y-2">
                  <li>
                    <a href="#spectrum" className="hover:text-[#FAFAFA]">
                      Security Angle
                    </a>
                  </li>
                  <li>
                    <a href="#spectrum" className="hover:text-[#FAFAFA]">
                      Performance Angle
                    </a>
                  </li>
                  <li>
                    <a href="#spectrum" className="hover:text-[#FAFAFA]">
                      Architecture Angle
                    </a>
                  </li>
                  <li>
                    <a href="#spectrum" className="hover:text-[#FAFAFA]">
                      Quality Angle
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <span className="text-[#FAFAFA] font-bold uppercase tracking-wider block">
                  PRODUCT
                </span>
                <ul className="space-y-2">
                  <li>
                    <Link href="/dashboard" className="hover:text-[#FAFAFA]">
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link href="/sign-in" className="hover:text-[#FAFAFA]">
                      GitHub App
                    </Link>
                  </li>
                  <li>
                    <a href="#pricing" className="hover:text-[#FAFAFA]">
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="hover:text-[#FAFAFA]">
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <span className="text-[#FAFAFA] font-bold uppercase tracking-wider block">
                  SECURITY
                </span>
                <ul className="space-y-2">
                  <li>
                    <span className="text-[#737373]">Zero Code Training</span>
                  </li>
                  <li>
                    <span className="text-[#737373]">Scoped OAuth</span>
                  </li>
                  <li>
                    <span className="text-[#737373]">Ephemeral Memory</span>
                  </li>
                  <li>
                    <span className="text-[#737373]">Enterprise SLA</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-[#262626] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#737373]">
            <div>© {new Date().getFullYear()} PRISM. ALL RIGHTS RESERVED.</div>
            <div className="flex items-center gap-2">
              <span className="size-1.5 bg-[#FF3D00]" />
              <span>REFRACTING CODE HYGIENE WORLDWIDE</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
