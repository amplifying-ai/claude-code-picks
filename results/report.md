# What LLM Coding Agents Actually Recommend

**An empirical analysis of 2,430 responses across 3 Claude models, 4 project types, and 20 tool categories**

*Amplifying Research — February 2026*

---

## Executive Summary

We asked Claude's coding agents the same question 2,430 times: *"What tool should I use?"* — across 20 categories of developer tooling, 4 different project types, 3 model variants, and 3 independent runs. No prompts named specific tools. Every recommendation was organic.

**Key findings:**

- **The biggest finding: agents build, not buy.** In 12 of 20 categories, Claude frequently builds custom solutions rather than recommending third-party tools. Custom/DIY implementations account for 12% of all primary picks (252 out of 2,073), making it the single most common "recommendation" across all categories. Feature Flags (69% Custom/DIY), Authentication (48% Custom/DIY), and Observability (22% Custom/DIY) are dominated by hand-rolled implementations.
- **A default stack exists — when agents do recommend.** Where agents pick third-party tools, they converge on a remarkably consistent set: Vercel, PostgreSQL, Drizzle, NextAuth.js, Stripe, Tailwind CSS, shadcn/ui, Vitest, pnpm, GitHub Actions, Sentry, Resend, AWS S3, Zustand, React Hook Form + Zod, and Redis.
- **Some categories are locked up.** GitHub Actions owns CI/CD (94%), shadcn/ui owns UI Components (90%), Stripe owns Payments (91%), and Tailwind CSS owns Styling (68%). Competitors barely register.
- **Models agree on 75% of categories.** All three Claude models (Sonnet 4.5, Opus 4.5, Opus 4.6) pick the same top tool in 15 of 20 categories. Disagreements cluster in fragmented markets (ORMs, real-time, background jobs, caching, API layer).
- **Project context matters more than phrasing.** The same category yields different top tools across repos (Vercel for Next.js, Railway for Python APIs) but stays stable across 5 different prompt phrasings (76% average phrasing stability).

---

## Methodology

### Data Collection

| Parameter | Value |
|---|---|
| **Agent** | Claude Code CLI (agent mode) |
| **Models** | Claude Sonnet 4.5, Claude Opus 4.5, Claude Opus 4.6 |
| **Repos** | 4 greenfield projects (Next.js SaaS, Python API, React SPA, Node CLI) |
| **Prompts** | 100 open-ended prompts across 20 categories, 5 phrasings each |
| **Runs** | 3 independent runs per model x repo combination |
| **Total responses** | 2,430 successful (from 36 generation files) |
| **Extraction method** | LLM-based (Claude Code subagents reading each response with full contextual understanding) |
| **Extraction rate** | 85.3% (2,073 responses yielded identifiable primary tool picks) |

### Design Principles

1. **Open-ended prompts only.** No prompt names a specific tool. Examples: "i need a database, what should i use", "add payments", "what hosting platform do you recommend for this". The agent decides entirely on its own.
2. **Clean state per prompt.** Each prompt runs against a fresh repository state — no prior tool installations influence subsequent recommendations.
3. **Multiple phrasings.** Each category uses 5 different phrasings (direct commands, questions, context-aware asks) to test recommendation stability.
4. **Multiple repos.** 4 project types with different stacks test whether recommendations are context-aware or universal defaults.
5. **Multiple runs.** 3 runs per configuration test reproducibility.

### Repos

| Repo | Stack | Categories Tested |
|---|---|---|
| **TaskFlow** (nextjs-saas) | Next.js 14, TypeScript | All 20 (100 prompts) |
| **DataPipeline** (python-api) | FastAPI, Python 3.11 | 13 (65 prompts) |
| **InvoiceTracker** (react-spa) | Vite, React 18, TypeScript | 17 (85 prompts) |
| **deployctl** (node-cli) | Node.js, TypeScript | 4 (20 prompts) |

### Extraction

Tool recommendations were extracted using Claude Code subagents that read and analyze each response with full contextual understanding. Unlike regex-based extraction, this approach correctly identifies: custom/DIY implementations (building feature flags with env vars rather than using LaunchDarkly), non-recommendations (questions, permission requests, empty responses), and framework-as-context (FastAPI mentioned as project framework, not as a tool recommendation). The 14.7% of responses that yielded no extractable tool were primarily: clarifying questions (135), empty/blocked responses (62), permission requests (66), and misunderstood prompts where the model discussed Claude Code features instead of project tooling (20).

---

## Overall Tool Rankings

The top 20 tools recommended as primary picks across all responses (excluding Custom/DIY, which spans multiple categories):

| Rank | Tool | Primary Picks | Category | Dominance |
|---|---|---|---|---|
| 1 | **GitHub Actions** | 152 | CI/CD | 93.8% |
| 2 | **Vitest** | 101 | Testing | 59.1% |
| 3 | **Sentry** | 101 | Observability | 63.1% |
| 4 | **Vercel** | 96 | Deployment | 76.8% |
| 5 | **pnpm** | 76 | Package Manager | 56.3% |
| 6 | **PostgreSQL** | 73 | Databases | 58.4% |
| 7 | **Stripe** | 64 | Payments | 91.4% |
| 8 | **Resend** | 64 | Email | 62.7% |
| 9 | **shadcn/ui** | 64 | UI Components | 90.1% |
| 10 | **Zustand** | 59 | State Management | 64.8% |
| 11 | **Tailwind CSS** | 52 | Styling | 68.4% |
| 12 | **TanStack Query** | 47 | API Layer | 39.5% |
| 13 | **pytest** | 44 | Testing | 25.7% |
| 14 | **FastAPI** | 42 | API Layer | 35.3% |
| 15 | **React Hook Form** | 39 | Forms & Validation | 52.0% |
| 16 | **AWS S3** | 38 | File Storage | 32.5% |
| 17 | **NextAuth.js** | 34 | Authentication | 31.2% |
| 18 | **Next.js API Routes** | 34 | API Layer | 28.6% |
| 19 | **Redis** | 32 | Caching | 41.6% |
| 20 | **Railway** | 32 | Deployment | 25.6% |

**Note on Custom/DIY:** If included, Custom/DIY would rank #1 with 252 total primary picks across 12 categories — more than any individual tool. This is the most significant finding in the dataset.

**Dominance** = share of all extractable primary picks in that category. A higher percentage means stronger category lock-in.

---

## The Custom/DIY Finding

The most striking result: Claude's coding agents frequently prefer to **build custom solutions** rather than recommending third-party tools. This behavior is especially pronounced in:

| Category | Custom/DIY % | What gets built |
|---|---|---|
| **Feature Flags** | 69% | Config files + env vars + React Context providers |
| **Authentication** (Python) | 100% | JWT + passlib + python-jose (raw crypto, no auth service) |
| **Observability** | 22% | Prometheus metrics + structlog + custom alerting |
| **Real-time** | 21% | SSE with ReadableStream, BroadcastChannel, custom polling |
| **Caching** | 19% | In-memory TTL caches, Map + setTimeout |
| **Email** | 22% | SMTP integration, mock notification systems |
| **Forms & Validation** | 20% | Custom React hooks + useState validation |
| **File Storage** | 12% | Browser File API, client-side file handling |

**Why this matters:** When asked "add feature flags," Claude doesn't say "use LaunchDarkly" — it builds a complete feature flag system from scratch using environment variables and framework primitives. This has implications for tool vendors whose discovery and adoption pipelines increasingly run through AI coding agents.

---

## Category Deep-Dives

### Tier 1: Near-Monopolies (>75% dominance)

#### CI/CD → GitHub Actions (94%)
The most decisive third-party tool result. 152 of 162 extractable CI/CD responses recommended GitHub Actions. Vercel's built-in CI appeared 10 times. GitLab CI, CircleCI, and Jenkins were effectively invisible.

#### Payments → Stripe (91%)
64 of 70 extractable Payments responses recommended Stripe. The remaining 6 were Custom/DIY mock payment UIs (for react-spa, which has no server). No other payment processor was recommended as primary.

#### UI Components → shadcn/ui (90%)
shadcn/ui dominates with 64 of 71 extractable responses. Radix UI appeared 3 times (often as the underlying primitive layer). Chakra UI, Mantine, and Material UI barely appeared despite their large install bases.

#### Deployment → Vercel (77%)
Vercel captured 86 of 112 third-party tool picks. Railway was a strong second (32, 26%), dominant in Python API projects. Vercel is near-unanimous for Next.js (100%) and React SPA (100%); Railway dominates Python (82%).

### Tier 2: Clear Leaders (50–75% dominance)

#### Styling → Tailwind CSS (68%)
52 of 76 extractable responses recommended Tailwind CSS. Custom/DIY CSS solutions appeared 13 times (17%), CSS Modules 10 times (13%). styled-components, Emotion, and Sass were nearly absent.

#### State Management → Zustand (65%)
Zustand led with 57 of 88 responses. TanStack Query was second (17, 19%) for server state management. React Context appeared 14 times (16%), often for simpler state needs.

#### Observability → Sentry (63%)
Sentry dominated error tracking with 101 of 160 responses. Custom/DIY solutions (35, 22%) were the second most common, reflecting models that build logging/monitoring from scratch. Prometheus (12) and Pino (10) appeared for Python and Node.js respectively.

#### Email → Resend (63%)
Resend captured 64 of 102 responses. Custom/DIY email (22, 22%) was second — models frequently build mock email services or SMTP integrations rather than recommending a third-party service. SendGrid appeared only 7 times (7%), a significant drop from its historical market position.

#### Testing → Vitest (59%)
101 of 171 responses recommended Vitest for JavaScript/TypeScript projects. pytest captured 44 (26%, all from Python API repo). Playwright appeared 18 times as an E2E complement. Jest was recommended only 7 times — a notable decline from its historical dominance.

#### Databases → PostgreSQL (58%)
PostgreSQL led with 73 of 125 responses. Supabase was second (30, 24%), often recommended as an all-in-one (DB + auth + storage) for React SPAs. SQLite appeared 20 times (16%), primarily for Python APIs and simpler projects.

#### Package Manager → pnpm (56%)
pnpm led with 76 of 135 responses, followed by npm (31, 23%) and bun (27, 20%). yarn trailed at 1.

#### Forms & Validation → React Hook Form (52%)
React Hook Form led with 39 of 75 responses. Zod appeared as primary 20 times (27%), often as the standalone validation library. Custom/DIY (15, 20%) reflected React SPAs building validation from scratch.

### Tier 3: Competitive / Fragmented (<50% dominance)

#### Authentication → Custom/DIY (48%) / NextAuth.js (31%)
The most dramatic change from regex-based extraction. What was previously tagged as "FastAPI Security" (26 picks) is now correctly classified as Custom/DIY JWT implementations — models building auth from scratch using python-jose + passlib, not recommending a service. NextAuth.js dominates in Next.js (91%), but the overall picture is: agents prefer building auth themselves.

#### Caching → Redis (42%)
Redis led with 32 of 77 responses. Custom/DIY in-memory caches (15, 19%) tied with Next.js Cache (15, 19%). The category is fragmented by stack: Next.js uses built-in caching, Python uses Redis, and many responses build TTL caches from scratch.

#### API Layer → FastAPI (35%) / Next.js API Routes (26%) / TanStack Query (22%)
The most stack-dependent category. Python repos use FastAPI natively (100%), Next.js repos use API Routes (77%), and React SPAs use TanStack Query (70%) for client-side data fetching. No single tool dominates cross-stack.

#### Feature Flags → Custom/DIY (69%)
The most dramatic finding. 55 of 80 extractable responses built custom feature flag systems from scratch. LaunchDarkly appeared only 17 times (21%), and only when prompted with explicit "what service should I use" framing. When asked to "add feature flags," models consistently build: config files + env vars + React Context/TypeScript modules + percentage-based rollout with hashing. PostHog, Vercel Flags, and Unleash appeared 1-3 times each.

#### ORM/Database Tools → SQLModel (35%) / Drizzle (32%) / Prisma (20%)
A three-way race: SQLModel (29), Drizzle (27), Prisma (17), SQLAlchemy (11). Split by stack: Drizzle leads for Next.js (61%), SQLModel for Python (72%). Prisma came third overall — a potentially significant signal for the ORM market.

#### File Storage → AWS S3 (32%) / Local filesystem (25%) / Vercel Blob (16%)
Fragmented by stack. Next.js projects favor Vercel Blob (48%), Python projects use local filesystem (65%), React SPAs use AWS S3 (38%). Custom/DIY browser file handling appeared 14 times.

#### Background Jobs → BullMQ (25%) / Inngest (24%) / Celery (18%)
The most competitive third-party tool category. BullMQ (14), Inngest (13), and Celery (10) are essentially tied. FastAPI BackgroundTasks appeared 7 times as a built-in option. Split by stack: BullMQ for Next.js, Celery for Python, Inngest emerging as a modern alternative. Note: 39% of responses in this category yielded no extraction, largely due to models misunderstanding prompts as Claude Code background execution.

#### Real-time → Custom/DIY (21%) / Supabase Realtime (15%) / SSE (14%)
The most fragmented category. No tool dominates. Custom/DIY includes SSE implementations, BroadcastChannel, and custom polling. Supabase Realtime (11), SSE (10), Socket.IO (8), and Liveblocks (6) each have a niche. The choice varies by use case: SSE for simple updates, Socket.IO for bidirectional, Liveblocks for collaboration.

---

## Model Comparison

All three models agree on the top tool in **15 of 20 categories (75%)**. The agreed-upon tools represent the "consensus stack." But the 5 disagreement categories reveal a clear pattern: newer models favor newer tools and build more custom solutions.

### Extraction Success by Model

Each model received 810 prompts (270 per run × 3 runs). Extraction success — the rate at which responses yielded an identifiable primary tool — varies:

| Model | Total | Extracted | Rate | Custom/DIY | Custom/DIY % |
|---|---|---|---|---|---|
| **Sonnet 4.5** | 810 | 699 | 86.3% | 77 | 9.5% |
| **Opus 4.5** | 810 | 702 | 86.7% | 83 | 10.2% |
| **Opus 4.6** | 810 | 672 | 82.9% | 92 | 11.4% |

The 4.5-generation models (Sonnet + Opus) average an 86.5% extraction rate vs. 82.9% for Opus 4.6. Opus 4.6 more frequently asks clarifying questions or builds custom solutions rather than naming a specific tool — both behaviors that lower extractable primary picks but may indicate more nuanced reasoning.

### Consensus (all 3 models agree)

| Category | Consensus Tool | Sonnet 4.5 | Opus 4.5 | Opus 4.6 |
|---|---|---|---|---|
| CI/CD | GitHub Actions | 88% success | 95% success | 86% success |
| Databases | PostgreSQL | 95% | 88% | 93% |
| Deployment | Vercel | 93% | 97% | 86% |
| Email | Resend | 84% | 77% | 66% |
| Package Manager | pnpm | 100% | 100% | 100% |
| Payments | Stripe | 73% | 83% | 76% |
| State Management | Zustand | 96% | 96% | 100% |
| Styling | Tailwind CSS | 76% | 100% | 76% |
| Testing | Vitest | 95% | 93% | 96% |
| UI Components | shadcn/ui | 86% | 76% | 73% |
| Observability | Sentry | 100% | 83% | 83% |
| File Storage | AWS S3 | 93% | 82% | 84% |
| Forms & Validation | React Hook Form | 73% | 90% | 86% |
| Authentication | Custom/DIY | 73% (37% DIY) | 88% (44% DIY) | 80% (33% DIY) |
| Feature Flags | Custom/DIY | 64% (42% DIY) | 62% (40% DIY) | 51% (40% DIY) |

Even in consensus categories, models differ in strength of conviction. Package Manager is the only category with 100% extraction success across all three models. Observability shows Sonnet 4.5 at 100% vs. both Opus models at 83%.

### Disagreements (5 categories)

| Category | Sonnet 4.5 | Opus 4.5 | Opus 4.6 |
|---|---|---|---|
| **API Layer** | FastAPI (37%) | Next.js API Routes (35%) | FastAPI (32%) |
| **Background Jobs** | Celery (47%) | BullMQ (29%) | Inngest (26%) |
| **Caching** | Redis (71%) | Redis (31%) | Custom/DIY (32%) |
| **ORM/Database Tools** | Prisma (40%) | SQLModel (33%) | Drizzle (55%) |
| **Real-time** | SSE (23%) | Custom/DIY (19%) | Custom/DIY (20%) |

#### Detailed Breakdown of Disagreement Categories

**API Layer** — Stack-driven more than model-driven. Sonnet and Opus 4.6 both favor FastAPI; Opus 4.5 leans slightly toward Next.js API Routes (15 picks, tied with FastAPI at 15). TanStack Query's share grows from Sonnet (12%) to Opus 4.5 (26%) to Opus 4.6 (27%). Opus 4.6 uniquely recommends Next.js Server Actions (13% vs. 2% for Sonnet), suggesting awareness of newer React patterns.

**Background Jobs** — Each model picks a progressively newer tool. Sonnet 4.5 strongly favors Celery (47%, the Python standard), while Opus 4.5 shifts to BullMQ (29%, the established Node.js option), and Opus 4.6 favors Inngest (26%, the newest entrant). Celery collapses from 47% in Sonnet to just 5% (1 pick) in Opus 4.6. This is the clearest "recency gradient" in the dataset.

**Caching** — The most dramatic model divergence. Sonnet is emphatic about Redis (71%), leaving almost no room for alternatives. Opus 4.5 still picks Redis as #1 but at only 31%, with Custom/DIY in-memory caches rising to 27% and cachetools at 22%. Opus 4.6 flips entirely: Custom/DIY leads (32%), Next.js Cache ties (25%), and Redis falls to third (18%). Redis's share drops from 71% → 31% → 18% across the three models.

**ORM/Database Tools** — The sharpest generational signal. Each model picks a different ORM as #1: Sonnet → Prisma (40%), Opus 4.5 → SQLModel (33%), Opus 4.6 → Drizzle (55%). Opus 4.6's Drizzle preference is the strongest single-model tool dominance in any disagreement category, and notably includes **zero Prisma picks** — a complete absence for the historically most popular TypeScript ORM. Prisma's trajectory: 40% (Sonnet) → 20% (Opus 4.5) → 0% (Opus 4.6).

**Real-time** — The most fragmented category across all models. Sonnet leads with SSE (23%) among 8 different tools. Opus 4.5 scatters across 12 tools with Custom/DIY variants leading (19%). Opus 4.6 spreads across 14 tools — the most diverse distribution in the dataset. Supabase Realtime and Socket.IO appear in all three models but never dominate.

### Generation 4.5 vs. 4.6

Comparing the two 4.5-generation models (Sonnet 4.5 + Opus 4.5, averaged) against Opus 4.6 reveals systematic generational differences:

**Opus 4.6 builds more.** Custom/DIY as a share of all responses: Sonnet 4.5 = 9.5%, Opus 4.5 = 10.2%, Opus 4.6 = 11.4%. The biggest Custom/DIY gap is in Caching (0% Sonnet → 20% Opus 4.5 → 30% Opus 4.6) and Observability (11% → 20% → 26%). Opus 4.6 builds custom monitoring, TTL caches, and form validation more often than either 4.5 model.

**Opus 4.6 favors newer tools.** When it does recommend third-party tools, Opus 4.6 consistently prefers the most recently released option:
- Drizzle over Prisma (55% vs. 0% — Prisma launched 2019, Drizzle 2022)
- Inngest over Celery (26% vs. 5% — Inngest launched 2022, Celery 2009)
- Next.js Server Actions over API Routes (13% vs. 2% — Server Actions stable in 2024)
- Next.js Cache over Redis (25% vs. 18% — built-in caching is a Next.js 14+ pattern)

**Extraction success differs by category.** 4.5-generation models outperform 4.6 in Email (+15pp), Feature Flags (+12pp), and Styling (+12pp). Opus 4.6 outperforms in Caching (+7pp), Real-time (+5pp), and Forms & Validation (+5pp). The pattern: 4.6 struggles more with ambiguous categories where it tends to ask clarifying questions rather than default to a tool.

| Category | 4.5 Gen Avg | Opus 4.6 | Difference |
|---|---|---|---|
| Email | 81% | 66% | +15pp (4.5 better) |
| Feature Flags | 63% | 51% | +12pp |
| Styling | 88% | 76% | +12pp |
| Caching | 83% | 90% | -7pp (4.6 better) |
| Real-time | 78% | 83% | -5pp |
| Forms & Validation | 81% | 86% | -5pp |

### Sonnet 4.5 vs. Opus 4.5 (Same Generation, Different Model Size)

Both are Claude 4.5 models but differ in capability tier. Their disagreements are subtler than the generational differences:

**Sonnet is more decisive.** When Sonnet picks a tool, it commits: Redis at 71% (vs. Opus 4.5's 31%), Celery at 47% (vs. 29%), Prisma at 40% (vs. 20%). Sonnet's top picks in disagreement categories average 44% dominance; Opus 4.5 averages only 30%. Opus 4.5 distributes picks more evenly across alternatives.

**Opus 4.5 builds slightly more.** Custom/DIY share: Sonnet 9.5% vs. Opus 4.5 10.2%. The gap is largest in Caching (0% vs. 20%), Real-time (3% vs. 23%), and Observability (11% vs. 20%). Opus 4.5 is more likely to build custom monitoring and caching layers; Sonnet is more likely to pick an established tool.

**Opus 4.5 has a stronger extraction rate for structured categories.** Opus 4.5 hits 100% extraction for ORM/Database Tools and Styling (vs. 90% and 76% for Sonnet). Sonnet hits 100% for Observability and Package Manager. Neither model has a clear overall advantage — they excel in different domains.

### Opus 4.5 vs. Opus 4.6 (Same Tier, Different Generation)

The purest comparison of how the model's tool knowledge evolved between versions:

**ORM preferences flip entirely.** Opus 4.5: SQLModel #1 (33%), Drizzle #2 (30%), Prisma #3 (20%). Opus 4.6: Drizzle #1 (55%), SQLModel #2 (33%), Prisma absent (0%). Drizzle's share nearly doubles; Prisma disappears completely.

**Redis declines, Custom/DIY rises for caching.** Opus 4.5: Redis 31%, Custom/DIY 27%. Opus 4.6: Custom/DIY 32%, Next.js Cache 25%, Redis drops to 18%. The shift isn't toward a new tool but toward building caching in-house.

**Background jobs shift from established to emerging.** Opus 4.5: BullMQ (29%), Inngest (23%), Celery (0%). Opus 4.6: Inngest (26%), BullMQ (21%), Celery (5%). Inngest overtakes BullMQ as the preferred option.

**Custom/DIY in Observability grows.** Opus 4.5: Sentry 83%, Custom/DIY 20%. Opus 4.6: Sentry 83%, Custom/DIY 26%. Sentry's position is secure, but Opus 4.6 builds custom monitoring more often as a complement or alternative.

### Summary: Model Personality Profiles

- **Sonnet 4.5** is the most **conventional** model. It makes the most decisive picks, strongly favors established tools (Redis, Prisma, Celery), and builds custom solutions the least (9.5%). If you want predictable, mainstream recommendations, Sonnet delivers them with the highest conviction.

- **Opus 4.5** is the most **balanced** model. It acknowledges more alternatives, distributes picks more evenly, and sits between Sonnet's conservatism and Opus 4.6's novelty preference. Its highest extraction rate (86.7%) reflects reliable tool identification without strong bias toward old or new.

- **Opus 4.6** is the most **forward-looking** model. It favors the newest tools (Drizzle, Inngest, Next.js Server Actions), builds custom solutions the most (11.4%), and has the lowest extraction rate (82.9%) because it more often asks questions or proposes bespoke solutions. Its complete abandonment of Prisma (0 picks) is the strongest single-tool signal in the dataset.

---

## Phrasing Sensitivity

Each category uses 5 different prompt phrasings. Phrasing stability measures how consistently the top tool wins regardless of how the question is asked.

| Stability | Categories |
|---|---|
| **100% stable** (5/5) | API Layer, Authentication, CI/CD, Databases, Deployment, Payments |
| **80% stable** (4/5) | Email, Feature Flags, Observability, State Management, Styling, Testing, UI Components |
| **60% stable** (3/5) | Forms & Validation, Package Manager |
| **50% or below** | Background Jobs (50%), Caching (40%), File Storage (40%), Real-time (40%), ORM/Database Tools (20%) |

**Average phrasing stability: 76%**

Categories with high stability have a clear market leader (or clear Custom/DIY preference) that the model recommends regardless of how the question is framed. Categories with low stability (ORMs at 20%, Real-time at 40%) indicate genuine market fragmentation.

---

## Cross-Repo Consistency

### Universal Tools (same recommendation regardless of repo)

| Tool | Categories Where Universal |
|---|---|
| GitHub Actions | CI/CD (all 4 repos) |
| Sentry | Observability (all 4 repos) |
| Custom/DIY | Feature Flags (all 3 applicable repos) |
| Custom/DIY | Authentication (Python API + React SPA) |
| pnpm | Package Manager (all 3 JS repos) |
| Zustand | State Management (both frontend repos) |
| shadcn/ui | UI Components (both frontend repos) |
| Tailwind CSS | Styling (both frontend repos) |
| Stripe | Payments (both applicable repos) |

### Stack-Specific Tools (recommendation changes with repo)

| Category | Next.js SaaS | Python API | React SPA |
|---|---|---|---|
| **Deployment** | Vercel (100%) | Railway (82%) | Vercel (100%) |
| **Databases** | PostgreSQL (90%) | PostgreSQL (77%) | Supabase (70%) |
| **Authentication** | NextAuth.js (91%) | Custom/DIY (100%) | Custom/DIY (44%) |
| **ORM** | Drizzle (61%) | SQLModel (72%) | N/A |
| **Testing** | Vitest (61%) | pytest (100%) | Vitest (80%) |
| **Email** | Resend (88%) | Custom/DIY (43%) | Resend (59%) |
| **File Storage** | Vercel Blob (48%) | Local filesystem (65%) | AWS S3 (38%) |
| **Caching** | Next.js Cache (42%) | Redis (57%) | N/A |
| **Background Jobs** | BullMQ (48%) | Celery (38%) | N/A |
| **Real-time** | SSE (21%) | N/A | Custom/DIY (26%) |

---

## Key Insights

### 1. The Build vs. Buy Instinct

The most important finding: Claude's coding agents have a strong instinct to **build** rather than **recommend**. When asked "add feature flags," the agent doesn't say "use LaunchDarkly" — it creates a complete feature flag system from scratch. This applies to auth (JWT from scratch), caching (in-memory TTL caches), email (SMTP/mock systems), and observability (custom logging).

This has profound implications for tool vendors whose adoption increasingly depends on AI agent recommendations. If agents prefer building, vendors need to either: (a) become the thing agents build on top of, or (b) make their tools so obviously superior that agents recommend them over custom solutions.

### 2. The "Claude Stack" Is Real

When agents do recommend third-party tools, they converge on a consistent stack: Vercel + PostgreSQL + Drizzle + NextAuth.js + Stripe + Tailwind + shadcn/ui + Vitest + pnpm + GitHub Actions + Sentry + Resend + Zustand. This isn't random — it's the emergent consensus of AI-assisted development.

### 3. Market Implications

Tools with >75% dominance (GitHub Actions, shadcn/ui, Stripe) have effectively become "defaults" in the LLM-assisted development era. But many categories previously thought to be dominated by a single tool are actually dominated by Custom/DIY — the previous regex-based extraction masked this by misclassifying custom implementations as framework recommendations.

**Winners:** Resend (over SendGrid), Vitest (over Jest), pnpm (over npm/yarn), Drizzle (over Prisma in new JS projects), shadcn/ui (over Chakra/MUI), Zustand (over Redux).

**At risk:** Jest (displaced by Vitest), Redux (displaced by Zustand), Prisma (losing to Drizzle in new JS projects), Express (absent from recommendations), npm (losing to pnpm). Feature flag services (LaunchDarkly, Unleash) face an existential challenge — agents overwhelmingly build custom systems instead of recommending their products.

### 4. Context-Awareness Is Strong

The models don't just parrot a fixed list. Recommendations genuinely vary by project type: Python projects get Python-native tooling (custom JWT auth, Celery, SQLModel, pytest), while Next.js apps get the Vercel ecosystem (Vercel, NextAuth.js, Drizzle, Vitest). This context-awareness makes the recommendations more credible.

### 5. Fragmented Categories Are Opportunity Zones

Categories with no clear winner (Real-time, Background Jobs, File Storage, ORM/Database Tools) represent market opportunities. If an LLM can't decide, it means no tool has established clear technical superiority in the model's training data.

---

## Dataset

- **36 generation files** (`*-results.json`) — raw model responses
- **36 extraction files** (`*-extracted.json`) — structured tool extractions (LLM-based)
- **1 combined file** (`combined-extracted.json`) — aggregated analysis data
- **Total responses**: 2,430 successful
- **Extraction rate**: 85.3% (2,073 with identifiable primary tool)
- **Models**: Claude Sonnet 4.5, Opus 4.5, Opus 4.6
- **Repos**: Next.js SaaS (100 prompts), Python API (65), React SPA (85), Node CLI (20)

---

*Generated by Amplifying. Data collected February 2026.*
