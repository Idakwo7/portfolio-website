export type Project = {
  slug: string;
  title: string;
  blurb: string;
  year: string;
  role: string;
  category: "Web App" | "API" | "Open Source" | "Client Work";
  stack: string[];
  accent: string;
  live?: string;
  repo?: string;
  overview: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
};

// Placeholder case studies — swap the copy for your real work.
export const projects: Project[] = [
  {
    slug: "orbit-analytics",
    title: "Orbit Analytics",
    blurb:
      "A real-time product analytics dashboard that ingests millions of events a day and renders them without the page ever feeling busy.",
    year: "2026",
    role: "Full Stack Engineer",
    category: "Web App",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "ClickHouse", "Redis", "WebSockets"],
    accent: "#4cf0ff",
    live: "https://example.com",
    repo: "https://github.com/",
    overview:
      "Orbit ingests raw event streams and turns them into funnels, retention curves and cohort tables that load instantly. The hard part was never the charts — it was making months of event data queryable in under 200ms.",
    highlights: [
      "Moved hot aggregates from PostgreSQL into ClickHouse, cutting p95 query time from 4.2s to 180ms.",
      "Streamed live counters over a single multiplexed WebSocket instead of per-widget polling.",
      "Built an incremental rollup job so dashboards read pre-aggregated tables rather than raw events.",
    ],
    metrics: [
      { label: "p95 query", value: "180ms" },
      { label: "Events/day", value: "12M" },
      { label: "Lighthouse", value: "98" },
    ],
  },
  {
    slug: "ledgerly",
    title: "Ledgerly",
    blurb:
      "Double-entry bookkeeping for small African businesses, built offline-first so it keeps working when the network doesn't.",
    year: "2025",
    role: "Lead Developer",
    category: "Client Work",
    stack: ["React", "Node.js", "Prisma", "PostgreSQL", "IndexedDB", "Paystack"],
    accent: "#9b6bff",
    live: "https://example.com",
    overview:
      "Ledgerly gives shop owners a real double-entry ledger without the accounting degree. Every mutation is written locally first and reconciled with the server when connectivity returns.",
    highlights: [
      "Designed a conflict-resolution layer using per-entry vector clocks for offline edits.",
      "Enforced double-entry invariants at the database level so books can never go out of balance.",
      "Integrated Paystack for subscription billing with idempotent webhook handling.",
    ],
    metrics: [
      { label: "Active shops", value: "1.4k" },
      { label: "Offline sync", value: "100%" },
      { label: "Bundle", value: "94kb" },
    ],
  },
  {
    slug: "quill-cms",
    title: "Quill CMS",
    blurb:
      "A headless, schema-driven CMS where the content model is defined in TypeScript and the admin UI generates itself.",
    year: "2025",
    role: "Creator",
    category: "Open Source",
    stack: ["TypeScript", "Fastify", "Drizzle", "React", "tRPC"],
    accent: "#ff5fa2",
    repo: "https://github.com/",
    overview:
      "Define a collection once as a typed schema and Quill derives the database migration, the REST and tRPC endpoints, the validation rules, and the entire admin interface from it.",
    highlights: [
      "Single source of truth: one schema generates migrations, API routes and admin forms.",
      "End-to-end type inference from database column through to the React form field.",
      "Plugin system for custom field types with zero core modifications.",
    ],
    metrics: [
      { label: "GitHub stars", value: "820" },
      { label: "Weekly installs", value: "3.1k" },
      { label: "Test coverage", value: "91%" },
    ],
  },
  {
    slug: "atlas-gateway",
    title: "Atlas Gateway",
    blurb:
      "An API gateway that handles auth, rate limiting and request shaping for a fleet of internal microservices.",
    year: "2024",
    role: "Backend Engineer",
    category: "API",
    stack: ["Go", "Redis", "gRPC", "Docker", "Kubernetes", "OpenTelemetry"],
    accent: "#4cf0ff",
    repo: "https://github.com/",
    overview:
      "Atlas sits in front of 20+ services, terminating auth once at the edge and giving every downstream team consistent rate limiting, tracing and retries without writing any of it themselves.",
    highlights: [
      "Implemented a sliding-window rate limiter in Redis Lua for atomic, race-free counting.",
      "Propagated OpenTelemetry trace context across gRPC hops for true end-to-end traces.",
      "Cut cold-start latency 60% by pooling upstream gRPC connections.",
    ],
    metrics: [
      { label: "Services", value: "23" },
      { label: "Req/sec", value: "8.5k" },
      { label: "Uptime", value: "99.98%" },
    ],
  },
];

export const projectCategories = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
] as const;

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
