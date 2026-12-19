#import "@preview/ttq-classic-resume:0.1.0": project-entry, resume, resume-header, section-header, table, timeline-entry

// Apply the resume styling to the document
#show: resume

// Like timeline-entry, but only the header is kept together: the bullets may
// continue on the next page (the template's entries never split, which left a
// half-empty page 1 before the long Freelance entry).
#let timeline-entry-long(body: none, ..args) = {
  timeline-entry(..args)
  {
    show list: set list(
      marker: box(fill: black, width: 3.5pt, height: 3.5pt, radius: 0pt, baseline: .5em),
      body-indent: 0.8em,
      indent: 0em,
    )
    body
  }
}

// Create your header with name and contact information
// Contacts are separated by ❖ symbols automatically


// Section headers create titled sections with an underline
// #section-header("Active Certifications")

// Use table for lists of items (certifications, awards, etc.)
// The table component auto-detects flat vs categorized structure
// #table(
//   items: (
//     [Offensive Security Certified Professional (OSCP)],
//     [GIAC Cyber Threat Intelligence (GCTI)],
//     [CompTIA CASP+, CySA+, Sec+, Net+, A+, Proj+],
//     [GIAC Machine Learning Engineer (GMLE)],
//   ),
//   columns: 2,
// )

#resume-header(
  name: "Omkar Panda",
  contacts: (
    "omkarpanda895@gmail.com",
    "+917436927520",
    "github.com/ReconElement",
    "omkarpanda.com",
    "linkedin.com/in/omkar-panda-40a010275/",
    "Berhampur, Odisha",
  ),
)
#section-header("Skills")

// Use table for categorized information like skills
// Each item has a 'category' and 'text'
// TYPESCRIPT / NODE / REACT
#table(
items: (
  (category: "Core Development", text: [Go, TypeScript, Python, Java, .NET C\#, SQL, React, Next.js, Rust]),
  (category: "Backend & APIs", text: [ Express.js, NestJS, REST APIs, WebSockets, FastAPI, Django DRF, .NET Core, Spring Boot]),
  (category: "Databases & Performance", text: [PostgreSQL, TimescaleDB, ClickHouse, MongoDB, Redis, Query Optimisation]),
  (category: "Cloud & Delivery", text: [AWS EC2/S3, GCP, Docker, GitHub Actions, Azure Pipeline, CI/CD])
),
columns: 2,
)
//DOTNET and AZURE
// #table(
// items: (
//   (category: "Core Development", text: [TypeScript, Python, SQL, React, Angular, C\#]),
//   (category: "Backend & APIs", text: [.NET Core, FastAPI, Entity Framework Core, LINQ]),
//   (category: "Databases & Performance", text: [PostgreSQL, MongoDB, Query Optimisation, Microsoft SQL Server]),
//   (category: "Cloud & Delivery", text: [AWS EC2/S3, Azure VM, Docker, Azure Pipeline, CI/CD])
// ),
// columns: 2,
// )
// #table(
// items: (
//   (category: "Core Development", text: [Java, TypeScript, ReactJS, SQL]),
//   (category: "Backend Development", text: [Spring Boot, ExpressJS]),
//   (category: "Databases", text: [PostgreSQL, Microsoft SQL Server, MySQL, MongoDB]),
//   (category: "Cloud & Infrastructure", text: [AWS EC2/S3, Docker, GitHub Actions, Nginx, CI/CD])
// ),
// columns: 2,

// )

#section-header("Work Experience")

// // Use timeline-entry for work experience, education, or achievements
// // heading-left: Company/School name, heading-right: Dates
// // subheading-left: Job title/Degree, subheading-right: Location
// // body: Native Typst content including lists (optional)

// Which Interstate write-up to use: "v1" is the original (8 Dec), "v2" (10 Dec)
// drops PR counts and the timeline. Switch back by changing this one value.
#let interstate-version = "v2"

#if interstate-version == "v2" [
#timeline-entry(
  heading-left: "Blink (formerly Interstate)",
  heading-right: "August 2026 – Present",
  subheading-left: "Full Stack Engineer",
  subheading-right: "Remote",
  body: [
    - Full-stack work on a real-time multi-chain crypto trading terminal (Solana, Ethereum, Base, BNB Chain
      and other networks): on-chain indexers, Go and TypeScript services on PostgreSQL, TimescaleDB,
      ClickHouse and Redis Streams, real-time WebSocket APIs, and the Next.js trading UI.
    - Built token analytics end to end: liquidity from the deepest pool across Uniswap V2/V3/V4 and Solana
      AMMs, full holder counts beyond RPC scan limits, holder and dev-wallet funding sources, LP
      burned/locked detection and wash-filtered volume; repeatable accuracy checks against an industry
      benchmark found and closed gaps in pool, holder and LP data.
    - Reworked Solana candle pricing for routed, aggregator and bonding-curve trades, with spike filtering
      and a repair tool for stored candles in TimescaleDB.
    - Extended the Go EVM indexer and token service to new chains: deployer-based dev wallets, holder
      snapshots and last-active times, pool reserves, LP-locker detection and launchpad metadata.
    - Shipped real-time features and APIs: live viewer counts over WebSockets, WebSocket hub hardening,
      volume-ranked search with copycat and spam flags, and a batch wallet-stats API on ClickHouse.
    - Built the frontend in Next.js, React and TypeScript: trade-page panels (pool, token info, tax, LP,
      funding, links, similar tokens), multi-chain holders tables, wallet and portfolio views (PnL, win
      rate, positions), wallet trackers, render optimisations on live boards, and a shared
      frontend–backend data contract with a conformance test suite.
    - Moved RPC, holder and balance workloads behind switchable provider fallbacks and a request budget
      shared across the fleet.
  ],
)
] else [
#timeline-entry(
  heading-left: "Blink (formerly Interstate)",
  heading-right: "August 2026 – Present",
  subheading-left: "Full Stack Engineer",
  subheading-right: "Remote",
  body: [
    - Building the real-time token-data platform behind a multi-chain crypto trading terminal (Solana,
      BNB Chain, Base, Ethereum, Robinhood Chain, Avalanche): on-chain indexers, Go APIs and WebSockets,
      and the Next.js trading UI; about 340 pull requests merged across 7 production services.
    - Built token analytics end to end: liquidity from the deepest pool across Uniswap V2/V3/V4 and
      Solana AMMs, full holder counts beyond RPC scan limits, holder and dev-wallet funding sources,
      LP burned/locked detection, and wash-filtered organic volume.
    - Reworked Solana candle pricing for routed, aggregator and bonding-curve trades, with spike filtering
      and a repair tool that corrects stored candles in TimescaleDB.
    - Shipped real-time and search features: live viewer counts over WebSockets, WebSocket hub hardening,
      search ranked by live trading volume with copycat and spam flags.
    - Built wallet and portfolio analytics (PnL, win rate, positions, streaks) and a batch wallet-stats API
      on ClickHouse.
    - During a data-provider outage, moved RPC workloads to backup providers behind switchable fallbacks,
      and built repeatable accuracy checks against a market-leading competitor to raise data quality.
  ],
)
]

#timeline-entry(
  heading-left: "100xDevs",
  heading-right: "August 2025 – April 2026",
  subheading-left: "Full Stack Engineer",
  subheading-right: "Noida, UP (On-site)",
  body: [
    - Built multiple specialised, low-latency Solana-based web apps and full-stack AI apps.
    - Collaborated with multiple teams on their blockchain and Solana ventures, working in Rust.
  ],
)

#timeline-entry-long(
  heading-left: "Freelance",
  heading-right: "April 2024 – August 2025",
  subheading-left: "Full Stack Engineer",
  subheading-right: "Remote",
  body: [
    - Architected and shipped full-stack TypeScript applications end to end, owning each product from
      PostgreSQL schema through the typed REST layer to the React client, keeping a single source of
      type truth across the network boundary.
    - Built and maintained RESTful APIs on Node.js and Express in TypeScript, serving high-traffic
      client-facing features under sustained production load.
    - Developed responsive React interfaces against typed API contracts, with explicit pending, empty,
      and error states across every mutating flow to eliminate ambiguous UI on slow or failed requests.
    - Containerised services with Docker and automated build, test, and deploy through CI/CD pipelines,
      making releases reproducible and rollback-safe rather than manual.
    - Instrumented and triaged production incidents across the stack, reducing critical bugs by 30%
      through targeted fixes backed by regression coverage.
    - Partnered directly with client teams and product owners to translate business requirements into
      technical designs, scoping trade-offs and constraints before implementation began.
    - Delivered DFDS Navig, a unified fleet-tracking dashboard surfacing live vessel location, predicted
      port ETA, and weather conditions on a single view, built on Node.js and React with event streams
      and message queues driving real-time updates from upstream tracking and weather feeds.
  ],
)

#timeline-entry(
  heading-left: "Cozentus Technologies Pvt. Ltd.",
  heading-right: "October 2023 – April 2024",
  subheading-left: "Software Developer Engineer",
  subheading-right: "Onsite",
  body: [
    - Engineered an end-to-end document-automation pipeline for COZMOS that ingests inbound email,
      extracts business data from PDF attachments, and transmits normalised JSON to downstream
      external APIs, replacing manual data re-entry.
    - Implemented the Django DRF API layer in Python with attachment sanitisation and
      validation at the boundary, rejecting malformed or unsafe files before they ever reached the processor.
    - Built the processor service around Azure Document Intelligence, mapping extracted key-value pairs
      onto a domain schema and applying core business rules to the structured output.
    - Developed the React dashboard and landing page alongside the authentication and PAM (privileged
      access management) service, owning both the front-end and back-end halves of each.
    - Separated Dev, Test, and Prod at both the code and CI/CD pipeline levels with environment-scoped
      configuration, removing cross-environment config leakage during releases.
  ],
)


#section-header("Education")

// Education entries use the same entry_block component
// Omit the body parameter if you don't need content
#timeline-entry(
  heading-left: "National Institute of Science and Technology",
  heading-right: "July 2023",
  subheading-left: "Bachelor of Technology in Computer Science & Engineering",
  subheading-right: "Berhampur, OD",
  body: [
     8.5 CGPA
  ]
)



#section-header("Projects")

// #project-entry(
//   name: "DFDS Navig",
//   body: [
//     - Built a unified fleet-operations dashboard consolidating live vessel location, predicted ETA at
//       port, and weather conditions into a single real-time view.
//     - Developed the backend on Node.js, streaming location and weather updates through message queues
//       and event streams so the dashboard reflects upstream changes without polling.
//     - Implemented ETA prediction display by combining live position feeds with route and weather data,
//       surfacing arrival estimates that update as conditions change.
//     - Built the React front-end with live-updating map and status views, subscribing to the event stream
//       to keep vessel state current without full page reloads.
//   ],
// )
// #project-entry(
//   name: "COZMOS 1",
//   body: [
//     - Architected an enterprise document-automation platform (Cozentus Technologies) that ingests
//       inbound email, extracts business data from PDF attachments, and forwards structured JSON to
//       downstream external APIs without manual intervention.
//     - Built the backend API layer with Node.js and Express in TypeScript, enforcing attachment security,
//       sanitisation, and validation at the ingress boundary before any file reached processing.
//     - Implemented the processor service around Azure Document Intelligence, deriving key-value pairs
//       from unstructured PDFs and applying core business rules to produce a normalised payload.
//     - Delivered the React front-end for the dashboard and landing page, plus end-to-end authentication
//       and the PAM (privileged access management) service across both tiers.
//     - Provisioned isolated Dev, Test, and Prod environments at the code and CI/CD pipeline levels,
//       enabling safe verification of releases before promotion.
//   ],
// )
#project-entry(
  name: "CrocTrade",
  url: "https://github.com/ReconElement/Backend, https://github.com/ReconElement/Poller, https://github.com/ReconElement/Engine",
  body: [
    - Architected a multi-service crypto trading application for SOL, BTC, and ETH, isolating the backend
      API, matching engine, and market-data poller into independent TypeScript processes on Node.js for
      fault isolation and independent scaling.
    - Decoupled the services using Redis Streams as a persistent, replayable event log, letting the engine
      consume order events at its own pace and rebuild state after a restart without message loss.
    - Modelled PostgreSQL as the ultimate source of truth for balances, orders, and trade history, with the
      engine's in-memory state reconciled against the database rather than trusted independently.
    - Exposed REST APIs consumed by an interactive React front-end covering order placement, live balances,
      and position views.
  ],
)

// Use project-entry for personal projects
// name: Project name, url: Project URL (optional), body: Native Typst content (optional)
#project-entry(
  name: "Hire",
  url: "https://github.com/ReconElement/Hire",
  body: [
    - Architected a data-heavy full-stack platform connecting human resource professionals to engineers
      and other professionals, spanning role management, CRUD APIs, and paginated query surfaces.
    - Built the API layer in Express and TypeScript with Prisma as the type-safe database client and
      migration tool, keeping the Postgres schema and application types in lockstep.
    - Implemented cookie-based JWT authentication with role-based access control and hard-delete
      semantics at the database layer.
    - Managed client state with Zustand and paired it with server-side pagination on list endpoints to
      keep payloads bounded as datasets grew.
  ],
)
// #project-entry(
//   name: "RosePERP",
//   url: "https://croctrade.omkarpanda.com/",
//   body: [
//     - A decentralized perpetual trading platform built on Solana, enabling users to trade leveraged perpetual contracts for crypto assets in a fast and low-latency environment.
//     - Implemented a multi-service architecture with Backend, Trading Engine, and Indexer/Poller services written in TypeScript and managed in a Turborepo.
//     - Services communicate using Redis Streams for persistent event processing and state synchronization, with PostgreSQL for trade history, user positions, and analytics.
//     - Developed secure and scalable REST APIs to connect the backend with the frontend, supporting real-time order execution, margin management, and risk controls.
//   ],
// )


#project-entry(
  name: "CRM Integrations",
  url: "https://github.com/ReconElement/FastAPI_trial",
  body: [
    - Engineered FastAPI backend integrations connecting web applications to external SaaS platforms,
      implementing OAuth 2.0 authorization-code flows for Airtable, HubSpot, and Notion.
    - Developed a custom OAuth integration layer in Python in the absence of a Passport.js equivalent,
      handling authorization redirects, code exchange, and state validation against CSRF.
    - Built reusable modules for secure token storage, refresh, and API communication, so additional
      providers are onboarded through configuration rather than rewriting flow logic.
  ],
)

#project-entry(
  name: "Managed Authentication Service in Rust",
  url: "https://github.com/ReconElement/AuthenticationPrevsRS",
  body: [
    - Engineered a modular authentication service in Rust handling authentication, authorization, and
      session management as a standalone, embeddable component.
    - Implemented JWT-based authentication with HttpOnly cookie handling, covering token issuance,
      validation, and refresh workflows.
    - Designed extensible role-based access control (RBAC) so authorization policy is declared per route
      rather than scattered through handler logic.
    - Packaged the system as an independent managed service that any application can integrate without
      inheriting its internals.
  ],
)

#project-entry(
  name: "Video and Screen Conferencing Application",
  url: "https://github.com/ReconElement/VideoConfApp, https://github.com/ReconElement/VideoConfAppFrontend",
  body: [
    - Built real-time peer-to-peer video conferencing application using PeerJS (WebRTC abstraction) for direct media streaming between clients, eliminating centralized server bottlenecks
    - Implemented multi-stream handling in React frontend supporting simultaneous video, audio, and screen share streams with dynamic UI toggling
    - Developed Node.js signaling backend managing peer discovery, connection routing, and session lifecycle events via WebSocket communication
    - Engineered stream capture and media constraints logic to handle browser compatibility and graceful fallback for unsupported capture APIs
    - Created reusable peer connection modules encapsulating PeerJS initialization, stream negotiation, and error recovery for extensible feature additions
  ],
)
