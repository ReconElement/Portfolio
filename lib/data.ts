import "server-only";

// ==========================================
// PERSONAL INFO
// ==========================================
// Asset paths ("/icons/...", "/documents/...") are written from the site
// root; lib/profile.ts prefixes them with the deploy base path.

export const personalInfo = {
  name: "Omkar Panda",
  shortName: "omkar",
  fullHandle: "omkar_panda",
  title: "Full Stack Engineer",
  // Path to a JPG/PNG in /public, or "" to show initials instead.
  avatar: "/images/profile/omkar.jpg",
  availableForHire: false,
  location: "Berhampur, Odisha, India",
  email: "omkarpanda895@gmail.com",
  website: "omkarpanda.com",
  // Meta description and link-preview text.
  description:
    "Full stack engineer building real-time crypto market data: Go and TypeScript services, on-chain indexers, WebSockets and React / Next.js trading interfaces.",
  bio: "I build real-time trading and market-data systems end to end, from on-chain indexers to APIs and the UI, mostly with",
  // Rendered after the inline tech badges and their closing period.
  bioSuffix:
    "Most recently: the indexers, Go APIs and WebSockets behind a multi-chain crypto trading terminal.",
  resume: "/documents/Omkar_Panda_Resume.pdf",
  github: "https://github.com/ReconElement",
  twitter: "https://x.com/cutteflok",
  linkedin: "https://www.linkedin.com/in/omkar-panda-40a010275/",
  // A booking link (cal.com, Calendly). Empty hides "Book a Call".
  calLink: "",
  githubUsername: "ReconElement",
  // Both accounts feed the contribution heatmap and the GitHub menu. The work
  // account's activity is in private repos; it only counts if that account
  // has "Include private contributions on my profile" turned on.
  githubAccounts: [
    { username: "ReconElement", label: "Personal projects", href: "https://github.com/ReconElement" },
    { username: "omkar-wr", label: "Work · Blink (formerly Interstate)", href: "https://github.com/omkar-wr" },
  ],
  rotatingTitles: [
    "Real-Time Market Data",
    "Go & TypeScript Backends",
    "On-Chain Indexers",
    "Full-Stack Web Apps",
    "Distributed Systems",
  ],
  inlineTechBadges: [
    {
      name: "Go",
      href: "https://go.dev/",
      icon: "/icons/tech/go-logo.svg",
      color: "cyan",
      bgClass: "bg-cyan-500/10",
      textClass: "text-cyan-400",
    },
    {
      name: "TypeScript",
      href: "https://www.typescriptlang.org/",
      icon: "/icons/tech/TypeScript.svg",
      color: "blue",
      bgClass: "bg-blue-500/10",
      textClass: "text-blue-400",
    },
    {
      name: "React",
      href: "https://react.dev/",
      icon: "/icons/tech/React-2.svg",
      color: "cyan",
      bgClass: "bg-sky-500/10",
      textClass: "text-sky-400",
    },
    {
      name: "Next.js",
      href: "https://nextjs.org/",
      icon: "/icons/tech/Next.js.svg",
      color: "white",
      bgClass: "bg-white/10",
      textClass: "text-white",
    },
  ],
};

export type PersonalInfo = typeof personalInfo;

// ==========================================
// NAV LINKS
// ==========================================

export const navLinks = [{ label: "Home", href: "#" }];

export type NavLink = (typeof navLinks)[number];

// ==========================================
// TECH STACK — flat icon list
// ==========================================

export interface TechItem {
  name: string;
  icon: string; // path to SVG/PNG
  invert?: boolean; // whether to apply filter: invert(1) for dark mode
}

export const techStack: TechItem[] = [
  // Languages
  { name: "Go", icon: "/icons/tech/go-logo.svg" },
  { name: "TypeScript", icon: "/icons/tech/TypeScript.svg" },
  { name: "JavaScript", icon: "/icons/tech/JavaScript.svg" },
  { name: "Python", icon: "/icons/tech/python-logo.svg" },
  { name: "Rust", icon: "/icons/tech/Rust.svg", invert: true },
  { name: ".NET / C#", icon: "/icons/tech/dotnet-logo.svg" },
  // Backend
  { name: "Node.js", icon: "/icons/tech/Node.js.svg" },
  { name: "Express.js", icon: "/icons/tech/Express.svg", invert: true },
  { name: "Django", icon: "/icons/tech/django-logo.svg" },
  { name: "WebSocket", icon: "/icons/tech/websocket.svg" },
  { name: "Socket.IO", icon: "/icons/tech/Socket.io.svg", invert: true },
  // Data
  { name: "Redis", icon: "/icons/tech/redis.svg" },
  { name: "MongoDB", icon: "/icons/tech/MongoDB.svg" },
  // Frontend
  { name: "React", icon: "/icons/tech/React-2.svg" },
  { name: "Next.js", icon: "/icons/tech/Next.js.svg" },
  { name: "Tailwind CSS", icon: "/icons/tech/Tailwind CSS.svg" },
  { name: "Redux", icon: "/icons/tech/redux.svg" },
  { name: "Material-UI", icon: "/icons/tech/material-ui.svg" },
  // Web3
  { name: "Solana", icon: "/icons/tech/solana.svg" },
  // Tools
  { name: "Git", icon: "/icons/tech/Git.svg" },
  { name: "GitHub", icon: "/icons/tech/GitHub.svg", invert: true },
  { name: "Postman", icon: "/icons/tech/Postman.svg" },
  { name: "Claude", icon: "/icons/tech/claude.png" },
];

// ==========================================
// PROJECTS
// ==========================================

export interface ProjectTech {
  name: string;
  icon: string;
  invert?: boolean;
  tooltip?: string;
}

export interface Project {
  title: string;
  description: string;
  image?: string;
  video?: string;
  techs: ProjectTech[];
  liveUrl?: string;
  githubUrl?: string;
  // false keeps the card off the site until flipped back.
  visible?: boolean;
}

const kw = (s: string) => `<span class="tech-keyword">${s}</span>`;

const allProjects: Project[] = [
  {
    title: "CrocTrade",
    image: "/images/projects/croctrade.svg",
    description: `A multi-service crypto trading platform for SOL, BTC and ETH: the backend API, ${kw("matching engine")} and market-data poller run as independent TypeScript services, decoupled by ${kw("Redis Streams")} as a replayable event log, with ${kw("PostgreSQL")} as the source of truth for balances, orders and trades.`,
    techs: [
      { name: "TypeScript", icon: "/icons/tech/TypeScript.svg", tooltip: "TypeScript: backend, engine and poller services in one Turborepo" },
      { name: "Node.js", icon: "/icons/tech/Node.js.svg", tooltip: "Node.js: each service runs as its own process for fault isolation" },
      { name: "Redis", icon: "/icons/tech/redis.svg", tooltip: "Redis Streams: persistent event log the engine replays after a restart" },
      { name: "Express.js", icon: "/icons/tech/Express.svg", invert: true, tooltip: "Express: REST API for orders, balances and positions" },
      { name: "React", icon: "/icons/tech/React-2.svg", tooltip: "React: order placement, live balances and position views" },
    ],
    githubUrl: "https://github.com/ReconElement/Engine",
  },
  {
    title: "Hire",
    image: "/images/projects/hire.svg",
    description: `A data-heavy hiring platform connecting HR professionals to engineers: ${kw("Express + TypeScript")} API with ${kw("Prisma")} over Postgres, ${kw("cookie-based JWT auth")} with role-based access, server-side pagination and ${kw("Zustand")} client state.`,
    techs: [
      { name: "TypeScript", icon: "/icons/tech/TypeScript.svg" },
      { name: "Express.js", icon: "/icons/tech/Express.svg", invert: true },
      { name: "React", icon: "/icons/tech/React-2.svg" },
      { name: "Node.js", icon: "/icons/tech/Node.js.svg" },
    ],
    githubUrl: "https://github.com/ReconElement/Hire",
  },
  {
    title: "Managed Authentication Service in Rust",
    image: "/images/projects/rust-auth.svg",
    description: `A standalone, embeddable ${kw("authentication service")} in Rust: JWT issuance, validation and refresh with ${kw("HttpOnly cookies")}, session management, and ${kw("role-based access control")} declared per route instead of scattered through handlers.`,
    techs: [{ name: "Rust", icon: "/icons/tech/Rust.svg", invert: true }],
    githubUrl: "https://github.com/ReconElement/AuthenticationPrevsRS",
  },
  {
    title: "Video & Screen Conferencing",
    image: "/images/projects/video-conf.svg",
    description: `Peer-to-peer video conferencing over ${kw("WebRTC")} (PeerJS): simultaneous video, audio and ${kw("screen-share streams")} in a React client, with a Node.js ${kw("WebSocket signaling")} server handling peer discovery and session lifecycle.`,
    techs: [
      { name: "React", icon: "/icons/tech/React-2.svg" },
      { name: "Node.js", icon: "/icons/tech/Node.js.svg" },
      { name: "WebSocket", icon: "/icons/tech/websocket.svg" },
      { name: "TypeScript", icon: "/icons/tech/TypeScript.svg" },
    ],
    githubUrl: "https://github.com/ReconElement/VideoConfApp",
  },
  {
    title: "CRM Integrations",
    image: "/images/projects/crm.svg",
    description: `${kw("FastAPI")} integrations connecting web apps to Airtable, HubSpot and Notion through ${kw("OAuth 2.0")} authorization-code flows, with CSRF state checks, ${kw("token refresh")} and storage, and new providers added by configuration.`,
    techs: [
      { name: "Python", icon: "/icons/tech/python-logo.svg" },
      { name: "Redis", icon: "/icons/tech/redis.svg" },
    ],
    githubUrl: "https://github.com/ReconElement/FastAPI_trial",
  },
  {
    title: "Market Basket Analysis",
    image: "/images/projects/market-basket.svg",
    description: `Data-mining on retail sales with ${kw("Apriori")} and ${kw("FP-growth")} to generate strong association rules, used to drive item placement, discounting and up-/down-sell strategies.`,
    techs: [{ name: "Python", icon: "/icons/tech/python-logo.svg" }],
    githubUrl: "https://github.com/ReconElement/MarketBasketAnalysis",
  },
  {
    title: "Face Mask Detection",
    image: "/images/projects/face-mask.svg",
    description: `Real-time detection of whether a person in a video feed is wearing a mask, using a ${kw("MobileNetV2")} ${kw("convolutional neural network")}. Built at the peak of the pandemic.`,
    techs: [{ name: "Python", icon: "/icons/tech/python-logo.svg" }],
    githubUrl: "https://github.com/ReconElement/Face-Mask-Detection-using-Deep-Learning",
  },
];

export const projects: Project[] = allProjects.filter(
  (p) => p.visible !== false
);

// ==========================================
// EXPERIENCE
// ==========================================

export interface Experience {
  role: string;
  company: string;
  companyLogo?: string;
  period: string;
  location: string;
  type: string;
  description: string;
  bullets: string[];
  // Shown as a link beside the role.
  url?: string;
  // Entries with visible: false are held back from the site.
  visible?: boolean;
}

// Which Interstate write-up the site shows. "v1" is the original (8 Dec);
// "v2" (10 Dec) drops PR counts and the timeline and splits backend and
// frontend work. Switch back by changing this one value.
const INTERSTATE_VERSION: "v1" | "v2" = "v2";

const interstateV1: Experience = {
    role: "Full Stack Engineer",
    company: "Blink (formerly Interstate)",
    companyLogo: "/images/company-logos/interstate.jpg",
    period: "Aug 2026 - Present",
    location: "Remote",
    type: "Full-Time",
    description: `Building the real-time token-data platform behind a ${kw("multi-chain crypto trading terminal")}: on-chain indexers, ${kw("Go")} APIs and ${kw("WebSockets")}, and the ${kw("Next.js")} trading UI. About 340 pull requests merged across 7 production services, covering Solana and five EVM chains (BNB Chain, Base, Ethereum, Robinhood Chain, Avalanche).`,
    bullets: [
      `${kw("Token analytics")}: liquidity from the deepest pool across Uniswap V2/V3/V4 and Solana AMMs, full holder counts beyond RPC scan limits, the funder of each holder and dev wallet, LP burned/locked detection, and volume with wash trading filtered out.`,
      `${kw("Price charts")}: reworked how Solana candles are priced for routed trades, aggregator trades and bonding curves, with spike filtering and a repair tool that fixes stored candles in ${kw("TimescaleDB")}.`,
      `${kw("Real-time")}: live "viewing now" counts on token pages, ${kw("WebSocket")} hub hardening, and a faster first frame for token pages.`,
      `${kw("Search")}: ranked results by live trading volume, flagged copycat and spam tokens, and put exact name/ticker matches first.`,
      `${kw("Wallets & portfolio")}: PnL, win rate, positions, funding source and streaks; KOL and X (Twitter) trackers; a batch wallet-stats API on ${kw("ClickHouse")}.`,
      `${kw("Reliability")}: during a data-provider outage, moved RPC workloads to backup providers behind switchable fallbacks, and built repeatable accuracy checks against a market-leading competitor to measure and raise data quality.`,
    ],
  };

const interstateV2: Experience = {
  role: "Full Stack Engineer",
  company: "Blink (formerly Interstate)",
  companyLogo: "/images/company-logos/interstate.jpg",
  period: "Aug 2026 - Present",
  location: "Remote",
  type: "Full-Time",
  description: `Full-stack work on a real-time ${kw("multi-chain crypto trading terminal")} (Solana, Ethereum, Base, BNB Chain and other networks): on-chain indexers, ${kw("Go")} and ${kw("TypeScript")} services on ${kw("PostgreSQL")}, ${kw("TimescaleDB")}, ${kw("ClickHouse")} and ${kw("Redis Streams")}, real-time ${kw("WebSocket")} APIs, and the ${kw("Next.js")} trading UI.`,
  bullets: [
    `${kw("Token analytics")}: liquidity from the deepest pool across Uniswap V2/V3/V4 and Solana AMMs, full holder counts beyond RPC scan limits, the first funder of each holder and dev wallet, LP burned/locked detection, and wash-filtered volume.`,
    `${kw("Data quality")}: built repeatable accuracy checks against an industry benchmark and used them to find and fix gaps in pool, holder and LP data.`,
    `${kw("Price charts")}: reworked Solana candle pricing for routed, aggregator and bonding-curve trades, with spike filtering and a repair tool for stored candles in TimescaleDB.`,
    `${kw("EVM chains")}: extended the Go EVM indexer and token service to new chains: deployer-based dev wallets, holder snapshots and last-active times, pool reserves, LP-locker detection and launchpad metadata.`,
    `${kw("Real-time & APIs")}: live viewer counts over WebSockets, WebSocket hub hardening, search ranked by live volume with copycat and spam flags, and a batch wallet-stats API on ClickHouse.`,
    `${kw("Frontend")}: trade-page panels (pool info, token info, tax, LP, funding, links, similar tokens), holders tables with funders across chains, wallet and portfolio views (PnL, win rate, positions), wallet trackers, render optimisations on live boards, and a shared frontend–backend data contract with a conformance test suite.`,
    `${kw("Reliability")}: moved RPC, holder and balance workloads behind switchable provider fallbacks and a request budget shared across the fleet.`,
  ],
};

const allExperiences: Experience[] = [
  INTERSTATE_VERSION === "v2" ? interstateV2 : interstateV1,
  {
    role: "Full Stack Engineer",
    company: "100xDevs",
    companyLogo: "/images/company-logos/100xdevs.jpg",
    period: "Aug 2025 - Apr 2026",
    location: "Noida, India",
    type: "On-site",
    description: `Built specialised, ${kw("low-latency Solana")} web apps and ${kw("full-stack AI")} apps, working with multiple teams on their blockchain and Solana ventures.`,
    bullets: [
      `Built multiple specialised, low-latency ${kw("Solana")}-based web apps and full-stack AI apps.`,
      `Collaborated with multiple teams on their blockchain and Solana ventures, working in ${kw("Rust")}.`,
    ],
  },
  {
    role: "Full Stack Engineer",
    company: "Freelance",
    companyLogo: "/images/company-logos/freelance.svg",
    period: "Apr 2024 - Aug 2025",
    location: "Remote",
    type: "Freelance",
    description: `Architected and shipped full-stack applications end to end, owning each product from ${kw("PostgreSQL")} schema through the typed REST layer to the ${kw("React")} client, keeping a single source of type truth across the network boundary.`,
    bullets: [
      `Built and maintained RESTful APIs on ${kw("Node.js")} and ${kw("Express")} in TypeScript, serving high-traffic client-facing features under sustained production load.`,
      `Developed responsive React interfaces against typed API contracts, with explicit pending, empty and error states across every mutating flow.`,
      `Containerised services with ${kw("Docker")} and automated build, test and deploy through ${kw("CI/CD")} pipelines, making releases reproducible and rollback-safe.`,
      `Instrumented and triaged production incidents across the stack, reducing critical bugs by 30% through targeted fixes backed by regression coverage.`,
      `Partnered directly with client teams and product owners to turn business requirements into technical designs, scoping trade-offs before implementation began.`,
      `Delivered ${kw("DFDS Navig")}, a fleet-tracking dashboard showing live vessel location, predicted port ETA and weather on one view, with event streams and message queues driving real-time updates.`,
    ],
  },
  {
    role: "Software Development Engineer",
    company: "Cozentus Technologies Pvt. Ltd.",
    companyLogo: "/images/company-logos/cozentus.jpg",
    period: "Oct 2023 - Apr 2024",
    location: "",
    type: "On-site",
    description: `Built ${kw("COZMOS")}, an end-to-end document-automation pipeline that ingests inbound email, extracts business data from PDF attachments, and sends normalised JSON to downstream APIs, replacing manual data re-entry.`,
    bullets: [
      `Implemented the ${kw("Django REST Framework")} API layer in Python with attachment sanitisation and validation at the boundary, rejecting malformed or unsafe files before they reached the processor.`,
      `Built the processor service around ${kw("Azure Document Intelligence")}, mapping extracted key-value pairs onto a domain schema and applying the core business rules.`,
      `Developed the ${kw("React")} dashboard and landing page alongside the authentication and ${kw("PAM")} (privileged access management) service, owning both front-end and back-end halves.`,
      `Separated Dev, Test and Prod at both the code and ${kw("CI/CD")} pipeline levels with environment-scoped configuration, removing cross-environment config leakage during releases.`,
    ],
  },
];

export const experiences: Experience[] = allExperiences.filter(
  (exp) => exp.visible !== false
);
