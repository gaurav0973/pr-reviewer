<p align="center">
  <img src="app/icon.svg" alt="PRism" width="120" height="120" />
</p>

<h1 align="center">PRism</h1>

<p align="center">
  <em>AI that reviews your pull requests from every angle — automated, context-aware code reviews posted directly to your GitHub PRs.</em>
</p>

<p align="center">
  <a href="#introduction">Introduction</a> •
  <a href="#screenshots">Screenshots</a> •
  <a href="#spectral-review-angles">Spectral Angles</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#core-logic">Core Logic</a> •
  <a href="#database-design">Database Design</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#environment-variables">Environment Variables</a> •
  <a href="#deployment">Deployment</a>
</p>

---

## Introduction

**PRism** is an advanced AI-powered code review platform that inspects pull requests from multiple architectural dimensions. Installed as a official GitHub App on your personal account or organization, PRism listens for pull request events (`opened`, `synchronize`, `reopened`) via webhooks and triggers an automated multi-angle review pipeline.

The review engine parses the PR diff, retrieves semantic codebase context from a vector store (Pinecone), and evaluates the changes through deep reasoning models via OpenRouter. The resulting multi-plane analysis is posted directly as a structured comment on the pull request.

**Key Highlights:**
- 🔄 **Fully Automated** — reviews trigger on every PR event via GitHub webhooks
- 📐 **5-Angle Spectrum** — Security, Performance, Architecture, Code Quality, and Maintainability
- 🧠 **Context-Aware** — repository code trees indexed in Pinecone for whole-codebase context
- ⚡ **Durable Async Processing** — Inngest handles background chunking, reasoning, and commenting
- 💳 **Usage-Based Billing** — Free tier and unlimited Pro tier managed via Razorpay
- 🎨 **ChaiUI Design** with dark and light themes, built on Next.js 16 and Tailwind CSS v4

---

## Screenshots

### Landing page

<p align="center">
  <img src="public/screenshots/landing-dark.png" alt="Landing page in the dark theme" width="100%" />
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="public/screenshots/landing-light.png" alt="Light theme" width="100%" />
      <p align="center">Light theme</p>
    </td>
    <td width="50%" valign="top">
      <img src="public/screenshots/sign-in.png" alt="Sign in" width="100%" />
      <p align="center">Sign in</p>
    </td>
  </tr>
</table>
<table>
  <tr>
    <td width="50%" valign="top">
      <img src="public/screenshots/review-angles.png" alt="Review angles" width="100%" />
      <p align="center">Review angles</p>
    </td>
    <td width="50%" valign="top">
      <img src="public/screenshots/pricing.png" alt="Pricing" width="100%" />
      <p align="center">Pricing</p>
    </td>
  </tr>
</table>

### Dashboard

Dashboard screenshots use sample data.

<p align="center">
  <img src="public/screenshots/dashboard.png" alt="Dashboard overview" width="100%" />
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="public/screenshots/pull-requests.png" alt="Pull requests" width="100%" />
      <p align="center">Pull requests</p>
    </td>
    <td width="50%" valign="top">
      <img src="public/screenshots/settings.png" alt="Settings" width="100%" />
      <p align="center">Settings</p>
    </td>
  </tr>
</table>

---

## Spectral Review Angles

PRism breaks down code inspection into 5 specialized review planes:

1. **Security & Vulnerabilities** — Secret detection, SQL/command injection vectors, OWASP Top 10 vulnerabilities, authentication and authorization flaws.
2. **Algorithmic Performance** — N+1 database queries, unindexed lookups, memory/heap leaks, asymptotic algorithmic bottlenecks.
3. **System Architecture** — Module coupling, circular dependencies, boundary leaks, SOLID design principles adherence.
4. **Code Quality & Idioms** — Strict typing, robust edge case coverage, clean idioms, null safety, exception handling.
5. **Test & Maintainability** — Untested execution branches, assertion quality, regression risks, readability.

---

## Tech Stack

<table>
  <thead>
    <tr>
      <th>Layer</th>
      <th>Technology</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Framework</strong></td>
      <td><a href="https://nextjs.org/">Next.js 16</a> (App Router, React 19, TypeScript)</td>
    </tr>
    <tr>
      <td><strong>Database</strong></td>
      <td><a href="https://www.postgresql.org/">PostgreSQL</a> via <a href="https://www.prisma.io/">Prisma ORM v7</a></td>
    </tr>
    <tr>
      <td><strong>Authentication</strong></td>
      <td><a href="https://www.better-auth.com/">Better Auth</a> with GitHub OAuth provider</td>
    </tr>
    <tr>
      <td><strong>AI / LLM</strong></td>
      <td><a href="https://sdk.vercel.ai/">Vercel AI SDK</a> + <a href="https://openrouter.ai/">OpenRouter</a></td>
    </tr>
    <tr>
      <td><strong>Vector Store</strong></td>
      <td><a href="https://www.pinecone.io/">Pinecone</a> — codebase embeddings & semantic retrieval</td>
    </tr>
    <tr>
      <td><strong>Background Jobs</strong></td>
      <td><a href="https://www.inngest.com/">Inngest</a> — durable async functions for reviews & syncs</td>
    </tr>
    <tr>
      <td><strong>Billing</strong></td>
      <td><a href="https://razorpay.com/">Razorpay</a> — subscription management via webhooks</td>
    </tr>
    <tr>
      <td><strong>GitHub API</strong></td>
      <td><a href="https://github.com/octokit/octokit.js">Octokit</a> — App + Installation-level authentication</td>
    </tr>
    <tr>
      <td><strong>Styling</strong></td>
      <td><a href="https://tailwindcss.com/">Tailwind CSS v4</a> + <a href="https://ui.chaicode.com">ChaiUI</a></td>
    </tr>
    <tr>
      <td><strong>State Management</strong></td>
      <td><a href="https://tanstack.com/query">TanStack React Query</a></td>
    </tr>
    <tr>
      <td><strong>Deployment</strong></td>
      <td><a href="https://vercel.com/">Vercel</a></td>
    </tr>
  </tbody>
</table>

---

## Core Logic

### High Level Design

The system is composed of four main flows: **authentication**, **GitHub App installation**, **repository sync**, and **automated PR review**. The diagram below shows how all services connect:

<p align="center">
  <img src="public/1.png" alt="High Level Design" width="100%" />
</p>

---

### GitHub App Installation

When a user signs in and installs the GitHub App, the installation flow links their account to a GitHub App installation ID. This enables the app to act on their behalf — listing repos, fetching diffs, and posting review comments.

**Flow:**
1. User clicks **"Install GitHub App"** on the dashboard
2. Redirected to GitHub's App installation page
3. GitHub redirects back to `/api/github/callback` with the `installation_id`
4. The callback handler links the installation to the authenticated user in the database
5. The user is redirected to the GitHub settings page on the dashboard

<p align="center">
  <img src="public/2.png" alt="GitHub App Installation Flow" width="100%" />
</p>

---

### Repository Sync

Users can sync a repository's codebase into Pinecone so the AI reviewer has full project context — not just the diff — when analyzing pull requests.

**Flow:**
1. User clicks **"Sync"** on a repo in the dashboard
2. An Inngest event (`repo/sync.requested`) is dispatched
3. The background function fetches the full Git tree via GitHub API
4. Code files (`.ts`, `.tsx`, `.py`, `.go`, `.rs`, etc.) under 100KB are filtered
5. Files are split into **80-line chunks** and upserted into a dedicated Pinecone namespace
6. The `RepoSync` record is updated with status `synced` and the chunk count

<p align="center">
  <img src="public/3.png" alt="Repository Sync Flow" width="100%" />
</p>

---

### GitHub Webhook — Automated PR Review

This is the core pipeline. When a pull request is opened, updated, or reopened, GitHub fires a webhook that triggers the full AI review cycle.

**Flow:**
1. GitHub sends a `pull_request` webhook to `/api/github/webhook`
2. The handler **verifies the signature** (`x-hub-signature-256`) using the webhook secret
3. The PR is saved to the database with status `pending`
4. User's review quota is checked (free-tier rate limiting)
5. An Inngest event (`github/pr.received`) is dispatched
6. The **review function** runs in the background:
   - Fetches the PR's changed files via GitHub API
   - Chunks the diff and upserts into a PR-specific Pinecone namespace
   - Queries the repo-sync namespace for related codebase context (if available)
   - Sends the diff + context to OpenRouter via the Vercel AI SDK
   - Posts the AI-generated markdown review as a **comment on the PR**
   - Updates the PR status to `reviewed` and saves the review text

<p align="center">
  <img src="public/4.png" alt="GitHub Webhook — PR Review Pipeline" width="100%" />
</p>

---

## Database Design

The application uses **PostgreSQL** with **Prisma ORM**. The schema is organized around users, authentication, GitHub integrations, pull requests, and repository syncs.

**Core Models:**

| Model | Purpose |
|---|---|
| `User` | Profile, plan (`free` / `pro`), Razorpay subscription metadata |
| `Account` | OAuth account links (GitHub provider) |
| `Session` | Active user sessions with token + expiry |
| `GithubInstallation` | 1:1 link between a user and their GitHub App installation ID |
| `PullRequest` | Tracked PRs — status, review comment, head SHA, base branch |
| `RepoSync` | Repository sync status, branch, chunk count |
| `Verification` | Email/token verification records |

**Status Flows:**

```
PR:        pending → processing → reviewed
                               ↘ rate_limited

RepoSync:  pending → syncing → synced
                            ↘ failed
```

<p align="center">
  <img src="public/db.png" alt="Database Schema Design" width="100%" />
</p>

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 20
- **PostgreSQL** database ([Neon](https://neon.tech), [Supabase](https://supabase.com), or local)
- **GitHub App** with webhook URL configured
- **Pinecone** account + index
- **OpenRouter** API key
- **Razorpay** account (optional for local dev)

### Installation

```bash
# Clone the repository
git clone https://github.com/gaurav0973/pr-reviewer.git
cd pr-reviewer

# Install dependencies
npm install

# Configure environment
cp .env.example .env    # then fill in your values

# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Start dev server
npm run dev
```

### Background Functions

Start the Inngest dev server in a separate terminal:

```bash
npx inngest-cli@latest dev
```

### Local Webhooks

Use [ngrok](https://ngrok.com/) to expose your local server for GitHub webhooks:

```bash
ngrok http 3000
```

Then set your GitHub App webhook URL to:
`https://<subdomain>.ngrok-free.dev/api/github/webhook`

---

## Environment Variables

```env
# ── Database ────────────────────────────────────────
DATABASE_URL="postgresql://user:password@localhost:5432/pr_reviewer"

# ── Better Auth ─────────────────────────────────────
BETTER_AUTH_SECRET="your-random-secret"
BETTER_AUTH_URL="http://localhost:3000"

# ── GitHub OAuth ────────────────────────────────────
GITHUB_CLIENT_ID="..."
GITHUB_CLIENT_SECRET="..."

# ── GitHub App ──────────────────────────────────────
GITHUB_APP_ID="..."
GITHUB_APP_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----"
GITHUB_WEBHOOK_SECRET="..."

# ── OpenRouter (AI) ────────────────────────────────
OPENROUTER_API_KEY="..."

# ── Pinecone ───────────────────────────────────────
PINECONE_API_KEY="..."
PINECONE_INDEX="..."

# ── Razorpay (Billing) ────────────────────────────
RAZORPAY_KEY_ID="..."
RAZORPAY_KEY_SECRET="..."
RAZORPAY_PLAN_ID="..."
RAZORPAY_WEBHOOK_SECRET="..."

# ── Inngest ────────────────────────────────────────
INNGEST_EVENT_KEY="..."
INNGEST_SIGNING_KEY="..."
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run prisma:generate` | Regenerate Prisma client |
| `npm run prisma:migrate` | Run database migrations |

---

## Deployment

Designed for **Vercel** deployment:

1. Connect the repo to Vercel
2. Add all environment variables in the Vercel dashboard
3. Prisma client auto-generates via the `postinstall` script
4. Set webhook and app URLs:
   - **Live Production URL:** `https://prism.mauryai.in`
   - **GitHub Webhook:** `https://prism.mauryai.in/api/github/webhook` (or `https://your-domain.vercel.app/api/github/webhook`)
   - **GitHub App Callback URL:** `https://prism.mauryai.in/api/auth/callback/github`
   - **Razorpay Webhook:** `https://prism.mauryai.in/api/razorpay/webhook`
5. Configure [Inngest Cloud](https://www.inngest.com/) → `https://prism.mauryai.in/api/inngest`

---

## License

This project is private. All rights reserved.
