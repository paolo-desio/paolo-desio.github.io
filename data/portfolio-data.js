/**
 * Yzenn Desio (Paolo Desio) Portfolio - Structured Content & Asset Registry
 *
 * HOW TO ADD NEW ASSETS LATER:
 * 1. Project screenshots: Drop optimized .webp into assets/images/ and set `screenshot` + `screenshotAlt` on the item in `selectedSystems`.
 *    The current images are AI-made concept screens. When you swap in a real screenshot, delete that item's `screenshotNote`.
 * 2. Client testimonials: Add verified, approved quote objects to `testimonials` below. The Testimonials section auto-renders when the array has 1+ items and stays cleanly hidden when empty.
 * 3. Client-meet photos: Add objects to `ecosystemGallery` below with verified captions.
 * 4. Contact backend: Set `contact.webhookUrl` to a real Cloudflare Pages Function / Formspree / API endpoint when live. When blank, the form never fakes submission; it prepares a verified mailto draft + one-click brief copy.
 */

export const siteConfig = {
  brandTop: "YZENN",
  brandBottom: "Desio",
  fullName: "Paolo Desio",
  publicBrand: "Yzenn Desio",
  role: "Co-founder, Operations & Technical Delivery",
  company: "Spawntel Technologies",
  companyUrl: "https://www.spawntel.com",
  productWorkstream: "Paaply",
  email: "admin@spawntel.com",
  ctaLabel: "Book a Call",
  ctaHref: "book.html",
  contact: {
    webhookUrl: "",
    directEmail: "admin@spawntel.com",
    companySite: "https://www.spawntel.com",
  },
};

export const selectedSystems = [
  {
    slug: "web-ordering-ops-system",
    category: "Full-Stack Web & Operations",
    title: "Full-Stack Web Ordering & Operations System",
    summary:
      "Customer ordering flow backed by live catalog pricing, payment-proof storage, fully-booked date controls, loyalty tracking, and automated test suites.",
    scope: "Production Web App + Serverless API + Database",
    stack: ["Next.js", "Tailwind CSS", "Cloudflare Pages Functions", "Supabase Postgres", "Turnstile"],
    screenshot: "assets/images/concept-ordering.webp",
    screenshotAlt: "Concept screen of an order desk with a menu list and a booking calendar",
    screenshotNote: "Concept preview",
    problem:
      "Manual chat orders created pricing mismatches, lost payment screenshots, double-booked delivery dates, and slow order confirmation during peak hours.",
    architecture: [
      "Static-exported customer storefront backed by thin Cloudflare Pages Functions handling validation, bot checks, and write orchestration.",
      "Relational Postgres schema on Supabase storing catalog pricing, per-date booking capacity blocks, loyalty counters, and private payment-proof uploads.",
      "Testable server module isolated on Web APIs with an in-memory stand-in database for full end-to-end verification prior to production credentials.",
    ],
    built: [
      "Database-backed menu catalog and barangay delivery fee lookup with route checking.",
      "Payment-proof upload pipeline with retention guardrails and staff review workflow.",
      "Per-date and master fully-booked toggles to prevent over-commitment.",
      "Automated unit and browser E2E test suites verifying mobile checkout and validation.",
    ],
    outcome:
      "Replaced scattered chat-based order intake with a structured, auditable ordering pipeline and handed over full documentation for dashboard integration.",
  },
  {
    slug: "multi-agent-ops-runtime",
    category: "AI Agent Infrastructure",
    title: "Multi-Agent Operations & Orchestration Runtime",
    summary:
      "Local multi-agent operating system combining structured vault memory, Discord command routing, calendar reminders, and human-approved browser automation.",
    scope: "Internal Operations System & Security Hardening",
    stack: ["Node.js", "Python", "Discord API", "Obsidian Vault", "CDP / Playwright", "Linux & Windows"],
    screenshot: "assets/images/concept-agents.webp",
    screenshotAlt: "Concept screen of an agent workspace with a message waiting for approval",
    screenshotNote: "Concept preview",
    problem:
      "Running specialist workflows across chats and terminals caused lost context between sessions, fragile background processes, and unguarded browser automation risks.",
    architecture: [
      "Shared markdown knowledge vault serving as single source of truth with strict read/write trust tiers so specialist agents stay grounded without corrupting memory.",
      "Queue-managed Discord orchestrator enforcing concurrency limits on constrained hardware, routing natural-language tasks, and logging telemetry.",
      "Hardened browser-control layer isolating agent profiles, enforcing per-agent domain allowlists, and requiring passphrase-minted Ed25519 approval tokens for high-impact actions.",
    ],
    built: [
      "Structured agent roster routing strategy, engineering, operations, marketing, legal, and finance lanes cleanly.",
      "Automated calendar sync delivering pre-start briefings and live workstation status telemetry.",
      "34 automated security tests verifying fail-closed domain allowlists and payload-bound approval tokens.",
      "Privacy-guarded operations telemetry filtering private tasks and secrets before emission.",
    ],
    outcome:
      "Turned ad-hoc AI prompts into a repeatable, auditable daily operating environment with clear human gates on destructive or outward actions.",
  },
  {
    slug: "meta-dm-crm-engine",
    category: "Messaging & CRM Automation",
    title: "Meta Direct Messaging CRM Engine",
    summary:
      "Facebook Messenger and Instagram DM operations engine with message routing, media transcription, multi-provider LLM fallback, and explicit human handoff.",
    scope: "Multi-Channel Business Messaging Runtime",
    stack: ["Node.js", "Meta Graph API", "LLM Fallback Routing", "FFmpeg", "VPS Architecture"],
    screenshot: "assets/images/concept-messaging.webp",
    screenshotAlt: "Concept screen of a message inbox with a handoff to a person",
    screenshotNote: "Concept preview",
    problem:
      "Business pages missed leads outside working hours, struggled to separate customer inquiries from owner commands, and broke silently when a single AI provider throttled.",
    architecture: [
      "Deterministic intake poller separating tenant configurations cleanly per business page with explicit platform-ID owner authentication.",
      "Media pipeline downloading voice notes and attachments for structured context parsing before drafting a concise reply.",
      "Multi-provider fallback chain with clean error redaction so raw HTTP errors never leak into customer threads.",
    ],
    built: [
      "ID-locked owner command permissions eliminating display-name spoofing.",
      "Stale-message cutoff and log rotation preventing restart storms and disk bloat.",
      "Clean human-handoff triggers for pricing quotes, custom jobs, and edge cases.",
      "Idea inbox and operational logging directly integrated with daily operator workflows.",
    ],
    outcome:
      "Established fast, guarded first-response handling across Meta channels while keeping real operators in control of final commitments.",
  },
  {
    slug: "tmux-ide-workspace",
    category: "Developer Tooling",
    title: "Terminal-First Developer Workspace (tmux-ide)",
    summary:
      "Self-contained multi-pane Linux TUI workspace built for fast coding, agent sessions, and shell operations without altering global user tmux settings.",
    scope: "Open Internal CLI Tooling (Kali Linux)",
    stack: ["POSIX Shell", "tmux", "Kali Linux", "CLI Ergonomics"],
    screenshot: "assets/images/concept-terminal.webp",
    screenshotAlt: "Concept screen of a terminal split into editor, agent and shell panes",
    screenshotNote: "Concept preview",
    problem:
      "Switching between heavy GUI windows slowed down local engineering sessions and broke muscle memory across different machines.",
    architecture: [
      "Isolated tmux server socket and self-contained configuration bundle symlinked to user PATH without touching existing ~/.tmux.conf.",
      "Cohesive dark-obsidian status chrome with clean keybindings for split terminals, editor panes, and agent runners.",
    ],
    built: [
      "One-command workspace bootstrap launching predictable project layouts.",
      "Clean pane navigation and session persistence across terminal restarts.",
      "Zero external runtime dependencies for instant startup on lightweight hardware.",
    ],
    outcome:
      "Daily driver workspace used across Kali Linux engineering and operations delivery sessions.",
  },
  {
    slug: "team-delivery-docs-system",
    category: "Operations & Delivery Standards",
    title: "Team Delivery Standards & Document Pipeline",
    summary:
      "Repeatable internal operations kit covering fillable NDA tooling, automated visual QA linters, privacy-guarded telemetry, and standardized delivery documentation.",
    scope: "Company-Wide Operations & QA Infrastructure",
    stack: ["HTML/CSS Print Pipeline", "Python QA Scripts", "Node.js Telemetry Guards", "Git"],
    screenshot: "assets/images/concept-documents.webp",
    screenshotAlt: "Concept screen of a fillable agreement with checks before sending",
    screenshotNote: "Concept preview",
    problem:
      "Client proposals, NDAs, and internal reports drifted in visual quality, took too long to format manually, and lacked mechanical checks before sending.",
    architecture: [
      "Browser-based fillable legal document templates with typed fields, drawn signatures, and clean PDF export preserving exact legal text.",
      "Automated lint and visual QA scripts validating spacing scales, contrast, typography rules, and confidentiality boundaries prior to delivery.",
    ],
    built: [
      "Interactive fillable NDA workflow supporting multi-signer handoffs with zero third-party SaaS lock-in.",
      "Fail-closed telemetry wrapper filtering sensitive personal or private scopes automatically.",
      "Standardized delivery backlog reporting format shared across engineering and operations.",
    ],
    outcome:
      "Cut turnaround time on operational paperwork and raised baseline consistency across Spawntel team deliverables.",
  },
];

export const services = [
  {
    title: "Workflow & Operations Engineering",
    lead: "Turn messy manual routines into documented, predictable systems.",
    description:
      "We map how work actually moves across your team, cut duplicate handoffs, define clear human approval points, and build structured workflows your staff can run without guesswork.",
    deliverables: [
      "End-to-end process and bottleneck mapping",
      "Human-in-the-loop approval gates and SOP documentation",
      "Operational dashboards, intake triage, and team handover training",
    ],
  },
  {
    title: "Full-Stack Web & Internal Tools",
    lead: "Fast, tested web applications built around real daily operations.",
    description:
      "From customer ordering portals to internal operational consoles, every build ships with clean database schemas, honest form validation, mobile-first ergonomics, and automated tests.",
    deliverables: [
      "Customer portals, booking/ordering flows, and admin tools",
      "Relational database schemas, serverless APIs, and storage pipelines",
      "Responsive UI QA, contrast checks, and E2E flow verification",
    ],
  },
  {
    title: "AI Agent & Messaging Infrastructure",
    lead: "Practical AI systems that remove drudgery while keeping humans in charge.",
    description:
      "Multi-agent workspaces, Messenger and Instagram DM triage engines, and guarded tool execution designed with fail-closed permissions, fallback routing, and clean escalation paths.",
    deliverables: [
      "Meta Messenger and Instagram DM intake with human handoff",
      "Multi-agent internal workspaces grounded in your real documents",
      "Permission allowlists, error redaction, and operational telemetry",
    ],
  },
];

export const deliveryProcess = [
  {
    title: "Learn the Process",
    detail:
      "Map how your operation runs today: where requests arrive, where staff copy-paste data, and where mistakes happen under load.",
  },
  {
    title: "Agree on Handoffs & Approvals",
    detail:
      "Lock exactly what software handles automatically and where a real human reviews or approves before money, data, or messages move.",
  },
  {
    title: "Build & Test with the Team",
    detail:
      "Ship working software in focused slices and test real edge cases on mobile and desktop before cutting over live operations.",
  },
  {
    title: "Train & Support",
    detail:
      "Deliver clear operating docs, walk your team through daily usage, and stay on hand to tighten rough edges after launch.",
  },
];

export const guides = [
  {
    slug: "mapping-manual-operations-before-automation",
    category: "Operations",
    readTime: "5 min read",
    title: "How to Map a Messy Business Operation Before Writing a Single Line of Code",
    summary:
      "Automating a broken workflow only makes mistakes happen faster. Here is the exact 4-part scoping checklist we run before building any system at Spawntel.",
    sections: [
      {
        heading: "Start with the real inputs, not the ideal flowchart",
        body: "Most process maps fail because they describe how the owner wishes things worked instead of what actually hits staff phones at 9 PM. Trace the last 20 real orders, inquiries, or tickets verbatim. Write down every missing field, screenshot, and follow-up question.",
      },
      {
        heading: "Separate deterministic rules from human judgment",
        body: "Price lookups, booking date availability, confirmation receipts, and folder routing belong in deterministic code. Custom exceptions, refunds, and high-value commitments belong behind a clear human approval step.",
      },
      {
        heading: "Define failure modes upfront",
        body: "Before picking tools or frameworks, answer three questions: What happens when a customer sends an incomplete message? What happens if a payment proof is unclear? What happens if an API times out mid-write? Designing those three branches first eliminates most post-launch chaos.",
      },
      {
        heading: "Ship the smallest working handoff first",
        body: "Replace one painful bottleneck end-to-end (such as structured order capture plus booking cutoff) and watch real staff use it for a week before adding reporting dashboards or secondary automations.",
      },
    ],
  },
  {
    slug: "human-in-the-loop-safety-gates",
    category: "AI Systems",
    readTime: "6 min read",
    title: "Human-in-the-Loop Safety Gates: Keeping AI Workflows Safe in Real Businesses",
    summary:
      "Why prompt instructions alone never secure an agent with access to private business data, and how to put real code-level boundaries around approvals.",
    sections: [
      {
        heading: "Prompt text is not a security boundary",
        body: "If an AI system reads untrusted customer messages, accesses internal records, and can trigger outward messages or database writes, a polite system prompt will eventually fail. Enforce permissions in code outside the model.",
      },
      {
        heading: "Identify principals by platform ID, never display name",
        body: "Admin commands and owner actions must verify immutable platform IDs or signed approval tokens. Never grant privileged permissions by matching a sender's display name.",
      },
      {
        heading: "Keep outward and destructive actions behind explicit confirmation",
        body: "Drafting a reply, summarizing an inbox, or preparing a record can happen automatically. Sending outward communications, deleting records, or modifying financial entries should require a single clear human confirmation bound to the exact payload.",
      },
      {
        heading: "Redact raw system errors before they reach customers",
        body: "Log full stack traces and HTTP status codes locally for operators, but branch cleanly on error flags so customers only ever see a calm fallback message and a real human escalation option.",
      },
    ],
  },
  {
    slug: "zero-slop-web-handoff-checklist",
    category: "Technical Delivery",
    readTime: "4 min read",
    title: "The Pre-Launch Handoff Checklist for Business Web Systems",
    summary:
      "A green build log does not prove a working website. Run these concrete user-surface checks before telling any client or team a system is live.",
    sections: [
      {
        heading: "Test every interactive path as a real user",
        body: "Click every CTA, submit every form with bad and empty inputs, and confirm success states appear only after a verified backend response. Never ship a button that leads nowhere or a form that pretends to submit.",
      },
      {
        heading: "Verify mobile widths and sticky layers on real viewports",
        body: "Check 375px and 768px widths for horizontal overflow, readable contrast, 44px tap targets, and drawer layering. Make sure sticky headers set scroll-padding-top so jumped sections never disappear behind the navbar.",
      },
      {
        heading: "Optimize media and eliminate layout shift",
        body: "Resize and compress hero portraits and team photos to WebP at 2x display dimensions, set explicit width and height attributes, and avoid hiding above-the-fold hero content behind JavaScript scroll reveals.",
      },
    ],
  },
];

export const blogPosts = [
  {
    slug: "human-empowerment-over-human-replacement",
    date: "Dec 2026",
    category: "Philosophy",
    readTime: "4 min read",
    title: "Why We Build AI to Empower Operators Instead of Replacing Them",
    summary:
      "The businesses that get lasting value from AI systems are not firing their teams. They are stripping away repetitive copy-paste friction so their people can make better decisions faster.",
    paragraphs: [
      "Most pitches in the AI market sell the same hollow promise: press one button, fire your team, and let autonomous bots run the company. In real small and growing businesses, that pitch falls apart within the first week.",
      "Real operations are full of nuance: repeat customers with special delivery instructions, suppliers changing stock mid-day, and edge cases that require real human accountability. When a blind automation breaks in front of a paying customer, the business loses trust immediately.",
      "At Spawntel Technologies, we build from the opposite premise: human empowerment over human replacement. Software should handle the repetitive tracking, validation, formatting, triage, and reminders that burn out good staff. People should own relationships, approvals, exceptions, and judgment calls.",
      "When you design systems around the operator instead of trying to erase them, adoption stops being a fight. Your team actually trusts the tool, spots issues earlier, and handles twice the volume without working twice the hours.",
    ],
  },
  {
    slug: "why-green-server-logs-lie",
    date: "Nov 2026",
    category: "Engineering",
    readTime: "5 min read",
    title: "A Green Build Log Is Not a Working Product",
    summary:
      "Hard lessons from shipping real customer web apps and local agent tooling: why real user-surface verification catches the bugs unit tests miss.",
    paragraphs: [
      "One of the fastest ways to burn client trust in technical delivery is calling a fix done because the build compiled or the server returned HTTP 200.",
      "Across real builds, the bugs that actually hurt users almost always happen at the boundary between code and human behavior: a stale cached asset, a mobile drawer trapped under a fixed header stacking context, a form that accepts an empty cart, or an external link that redirects into a dead app screen on iOS.",
      "Our delivery rule is simple: define done on the user's surface before writing code. Render the actual views across mobile and desktop, tab through keyboard focus, click every primary CTA, and test failure states intentionally. If a path has not been observed live, label it unverified until it is.",
    ],
  },
  {
    slug: "operations-and-engineering-belong-together",
    date: "Nov 2026",
    category: "Systems",
    readTime: "4 min read",
    title: "Why Operations and Technical Delivery Cannot Live in Separate Silos",
    summary:
      "Software fails when engineers build in isolation from daily business reality, and operations stall when SOPs live only in static documents.",
    paragraphs: [
      "Traditional setups split business operations and engineering into two worlds. Operations teams write long SOP documents nobody reads under pressure; engineering teams ship clean interfaces that miss how staff actually work on busy days.",
      "Sitting at the bridge of both roles at Spawntel changed how we scope every build. Every SOP becomes a product spec, and every technical constraint informs a cleaner business rule.",
      "Instead of writing a 10-page manual telling staff not to double-book delivery dates, we put a per-date capacity switch directly in the ordering flow. Instead of hoping teammates remember confidentiality rules, we enforce guardrails directly in the telemetry wrapper. Good engineering makes the right operational behavior the easiest behavior.",
    ],
  },
];

/**
 * TESTIMONIALS SLOT (Ready to drop in approved client quotes)
 * Example entry:
 * {
 *   quote: "Exact approved client quote, max 3 lines.",
 *   name: "Client Name",
 *   role: "Owner / Founder",
 *   company: "Company Name",
 * }
 */
export const testimonials = [];

export const ecosystemGallery = [
  {
    src: "assets/images/spawntel-founders.webp",
    width: 1440,
    height: 810,
    alt: "Spawntel Technologies founding and delivery team studio portrait",
    caption: "Spawntel Technologies team portrait.",
    featured: true,
    transparentBg: true,
  },
  {
    src: "assets/images/dost-ihub.webp",
    width: 1280,
    height: 720,
    alt: "Spawntel team at the DOST iHub Innovation Hub",
    caption: "DOST iHub Innovation Hub session.",
    featured: false,
    transparentBg: false,
  },
  {
    src: "assets/images/dti-meeting.webp",
    width: 1280,
    height: 960,
    alt: "Team coordination meeting at DTI office",
    caption: "DTI local business ecosystem meeting.",
    featured: false,
    transparentBg: false,
  },
  {
    src: "assets/images/team-delegation.webp",
    width: 1280,
    height: 720,
    alt: "Spawntel founders and technical delivery team during formal partner session",
    caption: "Partner scoping and team alignment session.",
    featured: false,
    transparentBg: false,
  },
];

export const credentials = [
  {
    title: "AI Fundamentals",
    issuer: "Google / Coursera",
    issued: "Oct 2026",
    verifyId: "X6J5JB135R0M",
    verifyUrl: "https://coursera.org/verify/X6J5JB135R0M",
    previewImage: "assets/images/cert-google-ai.webp",
  },
  {
    title: "Google AI Professional Certificate (7 Courses)",
    issuer: "Google / Coursera",
    issued: "Jul 2026",
    verifyId: "AUJDFP0ZT3I6",
    verifyUrl: "https://coursera.org/verify/professional-cert/AUJDFP0ZT3I6",
    previewImage: "",
  },
  {
    title: "Agents and Workflows",
    issuer: "OpenAI Academy",
    issued: "Jul 2026",
    verifyId: "8e05t77ebw",
    verifyUrl: "",
    previewImage: "",
  },
  {
    title: "Applied AI Foundations",
    issuer: "OpenAI Academy",
    issued: "Jul 2026",
    verifyId: "7sfh3isnx9",
    verifyUrl: "",
    previewImage: "",
  },
  {
    title: "AI Foundations",
    issuer: "OpenAI Academy",
    issued: "Jul 2026",
    verifyId: "krl83478mr",
    verifyUrl: "https://academy.openai.com/public/certificate/krl83478mr",
    previewImage: "",
  },
  {
    title: "Digital Marketing Certified",
    issuer: "HubSpot Academy",
    issued: "Jul 2026 - Aug 2027",
    verifyId: "b7cd3fa979784f3fbf9c15f31e06796d",
    verifyUrl: "",
    previewImage: "assets/images/cert-hubspot-dm.webp",
  },
];

export const coreStack = [
  {
    group: "Web & Product",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5 / CSS3"],
  },
  {
    group: "Data & Serverless",
    items: ["Supabase Postgres", "Cloudflare Pages Functions", "Node.js", "Python"],
  },
  {
    group: "AI & Messaging",
    items: ["Claude / Gemini / OpenAI APIs", "Multi-Agent Orchestration", "Meta Graph API", "Discord API"],
  },
  {
    group: "Operations & QA",
    items: ["Playwright / CDP", "Linux / tmux", "Git", "Automated Testing"],
  },
];
