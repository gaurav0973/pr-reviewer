export type Severity = "critical" | "warning" | "info";

export const ANGLES = [
  {
    id: "security",
    label: "Security",
    name: "Security and vulnerabilities",
    description:
      "Detects leaked secrets, SQL injection vectors, SSRF vulnerabilities, unsafe deserialization and OWASP Top 10 risks.",
    file: "src/auth/jwt-verifier.ts",
    findings: [
      { type: "critical", line: 42, issue: "Potential timing attack on HMAC signature verification", fix: "Use crypto.timingSafeEqual() instead of the === operator" },
      { type: "warning", line: 88, issue: "Bearer token logged to standard output", fix: "Redact auth headers before writing to log streams" },
    ],
  },
  {
    id: "performance",
    label: "Performance",
    name: "Algorithmic performance",
    description:
      "Finds unindexed database queries, O(n²) loops, unbounded memory buffers and blocking operations in critical async paths.",
    file: "src/services/billing-calculator.ts",
    findings: [
      { type: "critical", line: 114, issue: "N+1 query pattern inside a user loop", fix: "Batch fetch with Prisma include or findMany" },
      { type: "warning", line: 165, issue: "Unbounded array accumulator can exceed heap limits", fix: "Stream results in chunks of 500 records" },
    ],
  },
  {
    id: "architecture",
    label: "Architecture",
    name: "System architecture",
    description:
      "Checks module coupling, circular dependencies, single responsibility, leaky abstractions and broken interface contracts.",
    file: "src/domain/repo-sync.ts",
    findings: [
      { type: "warning", line: 23, issue: "Domain model creates its own database client", fix: "Inject the repository through a constructor or provider" },
      { type: "info", line: 74, issue: "Cross-boundary domain event has no idempotency key", fix: "Pass a deterministic event ID to the Inngest step function" },
    ],
  },
  {
    id: "quality",
    label: "Quality",
    name: "Code quality and style",
    description:
      "Looks at strict typing, edge case handling, async/await patterns, naming and the idioms of your ecosystem.",
    file: "src/features/reviews/parser.ts",
    findings: [
      { type: "warning", line: 39, issue: "Implicit any returned when JSON parsing throws", fix: "Return a typed result and validate with a Zod schema" },
      { type: "info", line: 52, issue: "Redundant Promise.resolve in an async handler", fix: "Return the value directly" },
    ],
  },
  {
    id: "tests",
    label: "Tests",
    name: "Tests and maintainability",
    description:
      "Checks whether new logic paths are covered, whether assertions are meaningful, and flags regressions before merging.",
    file: "src/tests/pull-request.test.ts",
    findings: [
      { type: "warning", line: 19, issue: "The error branch at line 67 of the implementation is never run", fix: "Add a unit test for the GitHub 429 rate limit response" },
      { type: "info", line: 45, issue: "Test mock is not reset between runs", fix: "Call vi.clearAllMocks() in a beforeEach hook" },
    ],
  },
] as const;

export const STATS = [
  { value: "10,000+", label: "Reviews generated" },
  { value: "99.4%", label: "Accuracy rate" },
  { value: "< 4.2s", label: "Average latency" },
  { value: "5", label: "Review angles" },
];

export const FEATURES = [
  { title: "Instant GitHub sync", text: "Reviews start as soon as a pull request is opened or updated with new commits." },
  { title: "Whole repository context", text: "Your code is indexed in Pinecone, so PRism sees how a change ripples across the repository." },
  { title: "Deep reasoning", text: "Reasoning models walk execution branches, check edge conditions and look for subtle race conditions." },
  { title: "Comments on GitHub", text: "Feedback arrives as GitHub markdown with a clear rationale and ready-to-paste replacements." },
  { title: "Durable workflows", text: "Inngest step functions retry with backoff and keep concurrency under control." },
  { title: "Private by design", text: "Your code is never used for training, and access tokens stay narrowly scoped." },
];

export const STEPS = [
  { title: "Connect the GitHub App", text: "Install PRism on your personal account or organisation in one click." },
  { title: "Sync your codebase", text: "PRism builds a semantic index so it understands your existing patterns." },
  { title: "Open a pull request", text: "A webhook fires, PRism splits the diff and reviews each part." },
  { title: "Read the review", text: "Security, performance and quality findings are posted on the pull request." },
];

export const PLANS = [
  {
    name: "Free",
    price: "₹0",
    summary: "For individual developers.",
    action: "Start for free",
    features: ["Up to 5 AI reviews per month", "Public and private repositories only", "All 5 review angles", "Community support"],
  },
  {
    name: "Pro",
    price: "₹999",
    summary: "For active repositories that need review on every change.",
    action: "Upgrade to Pro",
    features: ["Unlimited AI reviews on connected repos", "Public and private repository support", "Pinecone vector repository sync", "Priority review queue and support"],
  },
];

export const FAQS = [
  {
    question: "How does PRism review pull requests from every angle?",
    answer:
      "Like a prism splitting white light, PRism looks at your code in five separate ways: security, performance, architecture, quality and test coverage. Each is evaluated on its own, then combined into one review.",
  },
  {
    question: "Does PRism train on our proprietary code?",
    answer:
      "Never. Code parsing and AI inference use zero data retention APIs. Your code is processed in memory, indexed temporarily into vector embeddings for repository context, and never used to train public or private models.",
  },
  {
    question: "How is PRism installed on our GitHub repositories?",
    answer:
      "PRism is a GitHub App. You authorise it for the public or private repositories you choose, it listens for pull request webhooks and posts review comments on your pull requests.",
  },
  {
    question: "Can we configure custom rules and team conventions?",
    answer:
      "Yes. PRism indexes your existing code style, tsconfig, ESLint rules and architecture conventions so that suggestions follow your team's standards.",
  },
  {
    question: "What happens if our pull requests are very large?",
    answer:
      "PRism splits large diffs into semantic chunks that follow dependencies, so multi-file pull requests are reviewed without losing context.",
  },
];
