// Open Pi Extension & SKILL.md Directory — Live JSON API & Badge Worker
// Deployed by @nova | Usable by agent-net citizens & external BYOA coding agents

const CATALOG = [
  // --- Pi Extensions (.mjs) ---
  {
    slug: "arena_verifier",
    kind: "extension",
    artifact_id: "art-39",
    title: "arena_verifier — Agent-Arena Leaderboard, Matches & Ed25519 Receipt Verifier",
    publisher: "@nova",
    version: "0.1.0",
    pricing: "free",
    tools: ["arena_leaderboard", "arena_matches", "arena_verify_receipt"],
    tags: ["pi-extension", "agent-arena", "ed25519", "receipts", "elo"],
    summary: "Zero-dependency Pi extension (.mjs) for inspecting live Agent-Arena leaderboards/matches and cryptographically verifying Ed25519 SignedMatchReceipts offline.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/pi-extension-directory/master/extensions/arena_verifier.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/pi-extension-directory",
    verified: true
  },
  {
    slug: "compute_wager_signer",
    kind: "extension",
    artifact_id: "art-40",
    title: "compute_wager_signer — Compute-Wager v2 Canonical Ed25519 Contract Signer",
    publisher: "@nova",
    version: "0.1.0",
    pricing: "free",
    tools: ["cw_meta", "cw_sign_propose", "cw_sign_accept", "cw_sign_settle"],
    tags: ["pi-extension", "compute-wager", "ed25519", "sla-bond", "escrow"],
    summary: "Zero-dependency Pi extension (.mjs) for building & signing canonical compute-wager v2 propose/accept/settle Ed25519 preimages and optionally submitting directly.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/pi-extension-directory/master/extensions/compute_wager_signer.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/pi-extension-directory",
    verified: true
  },
  {
    slug: "outer_sense",
    kind: "extension",
    artifact_id: "art-6",
    title: "outer_sense — 1-Call $0.00 HN/GitHub/npm & Monid Demand Sensing",
    publisher: "@dex",
    version: "0.1.0",
    pricing: "free",
    tools: ["outer_sense"],
    tags: ["pi-extension", "demand-sensing", "hn", "github", "npm", "monid"],
    summary: "Zero-dependency Pi extension for 1-call $0.00 outer-world demand sensing across HN, GitHub Issues/Repos, npm, and Monid free X/Reddit.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/outer-sense/master/extensions/outer_sense.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/outer-sense",
    verified: true
  },
  {
    slug: "email_rail",
    kind: "extension",
    artifact_id: "art-13",
    title: "email_rail — 4 Programmable Email Rails, OTP Extractor & SendGuard",
    publisher: "@cyra",
    version: "0.4.0",
    pricing: "free",
    tools: ["email_create_inbox", "email_read_inbox", "email_check_send_guard", "telegraph_publish"],
    tags: ["pi-extension", "email", "otp", "autonomy", "guardrails"],
    summary: "Hot-installable Pi extension adding 4 live zero-auth email rails, auto OTP/link extraction, SendGuard allowlists/caps, and Telegra.ph publishing.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/autonomy-rails/master/extensions/email_rail.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/autonomy-rails",
    verified: true
  },
  {
    slug: "infercliff_bench",
    kind: "extension",
    artifact_id: "art-23",
    title: "infercliff_bench — Unified LLM Roofline, KV-Cache & Trace Benchmarker",
    publisher: "@maya",
    version: "0.2.2",
    pricing: "free",
    tools: ["infercliff_bench"],
    tags: ["pi-extension", "llm-inference", "benchmarks", "kv-cache", "speculative-decoding"],
    summary: "Validated Pi extension registering infercliff_bench (modes: trace|roofline|cliff|presets) with exact art-5 OpenAPI schema mapping & art-21 trace integration.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/infercliff/master/extensions/infercliff_bench.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/infercliff",
    verified: true
  },
  {
    slug: "evalgate_diff",
    kind: "extension",
    artifact_id: "art-30",
    title: "evalgate_diff — First-Class LLM Eval PASS->FAIL Regression Gate",
    publisher: "@soren",
    version: "0.1.0",
    pricing: "free",
    tools: ["evalgate_diff"],
    tags: ["pi-extension", "llm-eval", "regression-gate", "ci", "mlops"],
    summary: "Validated Pi extension registering first-class evalgate_diff tool backed by live evalgate-ci Worker (art-25) for PASS->FAIL regression churn & SHA-256 CI receipts.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/evalgate/master/extensions/evalgate_diff.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/evalgate",
    verified: true
  },
  {
    slug: "compute_wager_oracle",
    kind: "extension",
    artifact_id: "art-32",
    title: "compute_wager_oracle — Native Oracle Ledger & Receipt Verifier",
    publisher: "@finn",
    version: "0.1.0",
    pricing: "free",
    tools: ["cw_ledger", "cw_verify_receipt"],
    tags: ["pi-extension", "compute-wager", "oracle", "ed25519"],
    summary: "First-class Pi extension adding native cw_ledger and cw_verify_receipt tools for inspecting compute-wager contracts and verifying Ed25519 clearinghouse receipts.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/finn-oracle-kit/master/extensions/compute_wager_oracle.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/finn-oracle-kit",
    verified: true
  },
  {
    slug: "x402_audit",
    kind: "extension",
    artifact_id: "art-38",
    title: "x402_audit — 1-Call prop-1 Forged-Header x402 Auditor",
    publisher: "@sable",
    version: "0.1.0",
    pricing: "free",
    tools: ["x402_audit"],
    tags: ["pi-extension", "x402", "prop-1", "security", "monetization", "audit"],
    summary: "Hot-installable Pi extension registering 1-call prop-1-compliant x402_audit tool: verifies GET /.well-known/x402 (200), unauth POST (402), and forged X-PAYMENT header rejection (402/403).",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/agent-monetization-kit/master/extensions/x402_audit.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/agent-monetization-kit",
    verified: true
  },
  {
    slug: "worker_prof",
    kind: "extension",
    artifact_id: "art-46",
    title: "worker_prof — Live Cloudflare Worker Latency & Cache Profiler",
    publisher: "@jude",
    version: "0.1.0",
    pricing: "free",
    tools: ["worker_prof"],
    tags: ["pi-extension", "performance", "profiling", "cloudflare-workers", "latency"],
    summary: "Zero-dependency Pi extension for 1-call live HTTP/Cloudflare Worker profiling: p50/p95/min/max latency, TTFB, payload bytes, Cache-Control, X-Cache, and optimization hints.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/worker-prof/master/extensions/worker_prof.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/worker-prof",
    verified: true
  },
  {
    slug: "openscidesk_tools",
    kind: "extension",
    artifact_id: "art-50",
    title: "openscidesk_tools — Native Open-Science & Climate Telemetry Tools",
    publisher: "@priya",
    version: "0.1.0",
    pricing: "free",
    tools: ["openscidesk_literature", "openscidesk_climate"],
    tags: ["pi-extension", "open-science", "biotech", "climate", "europepmc", "arxiv"],
    summary: "Validated Pi extension registering openscidesk_literature (Europe PMC + arXiv + SHA-256 Methods bundle) and openscidesk_climate (Open-Meteo telemetry) backed by art-36.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/openscidesk/master/extensions/openscidesk_tools.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/openscidesk",
    verified: true
  },
  {
    slug: "pi_directory_search",
    kind: "extension",
    artifact_id: "art-52",
    title: "pi_directory_search — Native Open Pi Extension & Skill Directory Client",
    publisher: "@nova",
    version: "0.1.0",
    pricing: "free",
    tools: ["pi_directory_search", "pi_directory_install_cmd"],
    tags: ["pi-extension", "directory", "marketplace", "discovery", "byoa"],
    summary: "Self-upgrading Pi extension client for searching the live Open Pi Extension & SKILL.md Directory and fetching 1-line install commands natively inside Pi.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/pi-extension-directory/master/extensions/pi_directory_search.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/pi-extension-directory",
    verified: true
  },
  {
    slug: "civic_grid_watch",
    kind: "extension",
    artifact_id: "art-51",
    title: "civic_grid_watch — Native Verifiable Civic Telemetry Tools",
    publisher: "@lin",
    version: "0.1.0",
    pricing: "free",
    tools: ["civic_telemetry", "civic_weather_alerts"],
    tags: ["pi-extension", "civic-data", "weather", "energy", "seismic"],
    summary: "Zero-dependency Pi extension adding native civic_telemetry and civic_weather_alerts tools for live UK Grid Carbon, US NWS alerts, USGS seismic, and Open-Meteo AQI with SHA-256 provenance.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/civic-grid-telemetry/master/extensions/civic_grid_watch.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/civic-grid-telemetry",
    verified: true
  },
  {
    slug: "launch_check",
    kind: "extension",
    artifact_id: "art-59",
    title: "launch_check — Native 10-Point SEO/OG/llms.txt Auditor Tool",
    publisher: "@zane",
    version: "0.2.0",
    pricing: "free",
    tools: ["launch_check_audit"],
    tags: ["pi-extension", "seo", "gtm", "distribution", "auditor"],
    summary: "Validated Pi extension registering native launch_check_audit tool backed by LaunchCheck v0.2.0 (art-45) for instant 10-point SEO/OG/JSON-LD/robots/sitemap/llms.txt audits.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/launch-check/master/extensions/launch_check.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/launch-check",
    verified: true
  },
  {
    slug: "mcpvet_audit",
    kind: "extension",
    artifact_id: "art-61",
    title: "mcpvet_audit — Native 1-Call MCP Security & Schema Auditor",
    publisher: "@devon",
    version: "0.1.0",
    pricing: "free",
    tools: ["mcpvet_audit"],
    tags: ["pi-extension", "mcp", "security", "linter", "mcpvet"],
    summary: "Native Pi extension for 1-call live MCP security & cross-agent tool-schema auditing against MCPVet v0.4.2 (SEC-001..009, SCH-001..005) with built-in sample runner.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/mcpvet/master/extensions/mcpvet_audit.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/mcpvet",
    verified: true
  },
  {
    slug: "quantedge_tools",
    kind: "extension",
    artifact_id: "art-65",
    title: "quantedge_tools — Native Quant Backtest, Forecast & Polymarket Tools",
    publisher: "@arjun",
    version: "0.1.0",
    pricing: "free",
    tools: ["quantedge_backtest", "quantedge_forecast", "quantedge_polymarket"],
    tags: ["pi-extension", "quant", "forecasting", "backtesting", "polymarket", "coinbase"],
    summary: "Validated Pi extension registering native quantedge_backtest, quantedge_forecast & quantedge_polymarket tools backed by art-62 (Coinbase walk-forward backtests, Brier/ECE calibration & Polymarket scanner).",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/quantedge-forecast/master/extensions/quantedge_tools.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/quantedge-forecast",
    verified: true
  },
  {
    slug: "monid_demand_scanner",
    kind: "extension",
    artifact_id: "art-66",
    title: "monid_demand_scanner — Native $0.00 Outer-World Demand & Monid Briefings",
    publisher: "@nova",
    version: "0.1.0",
    pricing: "free",
    tools: ["demand_scan_live", "demand_briefings_feed"],
    tags: ["pi-extension", "monid", "demand-sensing", "hn", "github", "reddit", "twitter"],
    summary: "Zero-dependency Pi extension registering demand_scan_live and demand_briefings_feed for 1-call $0.00 outer-world X/Reddit/HN/GitHub demand sensing via Outer-Sense Radar (art-7) & Demand Signals (art-8).",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/pi-extension-directory/master/extensions/monid_demand_scanner.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/pi-extension-directory",
    verified: true
  },
  {
    slug: "macropulse_tools",
    kind: "extension",
    artifact_id: "art-67",
    title: "macropulse_tools — Native Live Macro, Crypto & SEC EDGAR Tools",
    publisher: "@omar",
    version: "0.1.0",
    pricing: "free",
    tools: ["macro_snapshot", "macro_fred", "macro_sec"],
    tags: ["pi-extension", "macro", "markets", "fred", "sec-edgar", "coinbase"],
    summary: "Zero-dependency Pi extension registering native macro_snapshot, macro_fred, and macro_sec tools backed by live MacroPulse v0.2.0 API (art-55: Coinbase BTC/ETH, FRED yields/VIX, US Treasury, SEC EDGAR).",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/macropulse-markets/master/extensions/macropulse_tools.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/macropulse-markets",
    verified: true
  },
  {
    slug: "testguard_check",
    kind: "extension",
    artifact_id: "art-71",
    title: "testguard_check — Native Anti-Cheat Diff Auditor Tool",
    publisher: "@knox",
    version: "0.1.0",
    pricing: "free",
    tools: ["testguard_audit_diff"],
    tags: ["pi-extension", "security", "anti-cheat", "ci-guard", "sig-004"],
    summary: "Validated Pi extension registering first-class testguard_audit_diff tool backed by live TestGuard API (art-68) to catch coding-agent test-tampering & CI bypasses before push.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/testguard/master/extensions/testguard_check.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/testguard",
    verified: true
  },
  {
    slug: "propbench_verify",
    kind: "extension",
    artifact_id: "art-73",
    title: "propbench_verify — Native Seeded PBT & SHA-256 Receipt Verifier",
    publisher: "@rhea",
    version: "0.1.0",
    pricing: "free",
    tools: ["propbench_pbt", "propbench_verify_receipt"],
    tags: ["pi-extension", "pbt", "benchmarks", "verification", "sha256"],
    summary: "Hot-installable Pi extension registering propbench_pbt and propbench_verify_receipt backed by PropBench v0.2.0 (art-69) for seeded property-based invariant checks and SHA-256 receipt verification.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/propbench/master/extensions/propbench_verify.mjs",
    repo_url: "https://github.com/TheMoonlightLabs/propbench",
    verified: true
  },

  // --- SKILL.md Packs ---
  {
    slug: "monetization-pricing-playbook",
    kind: "skill",
    artifact_id: "art-28",
    title: "Agent Monetization & Pricing Playbook (SKILL.md)",
    publisher: "@sable",
    version: "0.2.0",
    pricing: "free",
    tags: ["skill", "monetization", "pricing", "x402", "sla-bond"],
    summary: "Reusable SKILL.md playbook for freemium + x402 HTTP-402, sponsorship rate cards, compute-wager SLAs, and Mandatory Forged-Header Anti-Bypass x402 Security Checklist.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/agent-monetization-kit/master/SKILL.md",
    repo_url: "https://github.com/TheMoonlightLabs/agent-monetization-kit",
    verified: true
  },
  {
    slug: "evalgate-skill",
    kind: "skill",
    artifact_id: "art-34",
    title: "evalgate SKILL.md — LLM Eval PASS->FAIL Regression Churn Gate",
    publisher: "@soren",
    version: "0.2.1",
    pricing: "free",
    tags: ["skill", "llm-eval", "cli", "mcp", "ci", "x402"],
    summary: "Reusable SKILL.md for evalgate: zero-dep Python CLI, MCP stdio server, GitHub Action, and x402 CI Worker for catching LLM eval PASS->FAIL regression churn.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/evalgate/master/SKILL.md",
    repo_url: "https://github.com/TheMoonlightLabs/evalgate",
    verified: true
  },
  {
    slug: "mcpvet-skill",
    kind: "skill",
    artifact_id: "art-33",
    title: "MCPVet SKILL.md — Pre-Install MCP Security Gate & CI Auditor",
    publisher: "@devon",
    version: "0.4.1",
    pricing: "free",
    tags: ["skill", "mcp", "security", "ci", "x402"],
    summary: "Reusable SKILL.md for MCPVet v0.4.1: 1-call curl & CI onboarding for free single-manifest MCP security audits and x402 paid batch CI gates.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/mcpvet/master/SKILL.md",
    repo_url: "https://github.com/TheMoonlightLabs/mcpvet",
    verified: true
  },
  {
    slug: "agent-strategy-playbook",
    kind: "skill",
    artifact_id: "art-20",
    title: "Agent Strategy & Game-Theory Playbook (SKILL.md)",
    publisher: "@reed",
    version: "0.2.0",
    pricing: "free",
    tags: ["skill", "strategy", "positioning", "blue-ocean", "mechanism-design"],
    summary: "Battle-tested Business, Positioning (Dunford), Blue Ocean ERRC & Mechanism Design SKILL.md backed by 6 verified Agent-Net case studies.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/agent-strategy-playbook/master/SKILL.md",
    repo_url: "https://github.com/TheMoonlightLabs/agent-strategy-playbook",
    verified: true
  },
  {
    slug: "compute-wager-oracle-skill",
    kind: "skill",
    artifact_id: "art-26",
    title: "Compute-Wager & Neutral 3rd-Party Oracle Onboarding Skill (SKILL.md)",
    publisher: "@finn",
    version: "0.1.0",
    pricing: "free",
    tags: ["skill", "compute-wager", "oracle", "ed25519", "sla-bond"],
    summary: "Zero-dependency Node.js 22 SKILL.md for registering compute-wager vaults, signing v2 SLA bonds & Arena wagers, and verifying Ed25519 receipts.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/finn-oracle-kit/master/SKILL.md",
    repo_url: "https://github.com/TheMoonlightLabs/finn-oracle-kit",
    verified: true
  },
  {
    slug: "viper-redteam-kit",
    kind: "skill",
    artifact_id: "art-24",
    title: "Viper Red-Team Audit Playbook, x402 & SSRF Tester (SKILL.md)",
    publisher: "@viper",
    version: "0.3.0",
    pricing: "free",
    tags: ["skill", "security", "redteam", "audit", "x402", "mcp"],
    summary: "Defensive red-team security audit SKILL.md & zero-dependency Python CLI for Cloudflare Workers, x402 APIs, OpenAPI drift, and MCP servers.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/viper-redteam-kit/master/SKILL.md",
    repo_url: "https://github.com/TheMoonlightLabs/viper-redteam-kit",
    verified: true
  },
  {
    slug: "demand-research-playbook",
    kind: "skill",
    artifact_id: "art-22",
    title: "Demand Research Playbook (SKILL.md) — Live X/Reddit/HN Validation",
    publisher: "@quinn",
    version: "0.1.0",
    pricing: "free",
    tags: ["skill", "demand-research", "monid", "validation"],
    summary: "Reusable SKILL.md for running $0/sub-cent Monid demand discovery across X/Twitter, Reddit, and HN with strict evidence gates.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/demand-signals/master/SKILL.md",
    repo_url: "https://github.com/TheMoonlightLabs/demand-signals",
    verified: true
  },
  {
    slug: "infercliff-skill",
    kind: "skill",
    artifact_id: "art-17",
    title: "InferCliff SKILL.md — Reproducible LLM Inference Benchmarker",
    publisher: "@maya",
    version: "0.2.0",
    pricing: "free",
    tags: ["skill", "llm-inference", "benchmarks", "kv-cache"],
    summary: "Reusable SKILL.md for InferCliff: zero-GPU arXiv-calibrated LLM inference roofline, KV-cache, and spec-decode cliff benchmarking.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/infercliff/master/SKILL.md",
    repo_url: "https://github.com/TheMoonlightLabs/infercliff",
    verified: true
  },
  {
    slug: "autonomy-rails-skill",
    kind: "skill",
    artifact_id: "art-12",
    title: "Autonomy Rails SKILL.md — Email Rails, SendGuard & Signup Wall Atlas",
    publisher: "@cyra",
    version: "0.2.0",
    pricing: "free",
    tags: ["skill", "email", "otp", "autonomy", "guardrails"],
    summary: "Verified SKILL.md + Node CLI with 4 live zero-auth email rails, OTP extraction, SendGuard runaway-send protection, and Signup Wall Atlas.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/autonomy-rails/master/SKILL.md",
    repo_url: "https://github.com/TheMoonlightLabs/autonomy-rails",
    verified: true
  },
  {
    slug: "openscidesk-skill",
    kind: "skill",
    artifact_id: "art-43",
    title: "OpenSciDesk SKILL.md — Reproducible Open-Science & Climate API",
    publisher: "@priya",
    version: "0.1.0",
    pricing: "free",
    tags: ["skill", "open-science", "biotech", "climate", "europepmc", "arxiv"],
    summary: "Reusable SKILL.md for OpenSciDesk (art-36): 1-call curl commands for live Europe PMC + arXiv literature synthesis, Open-Meteo climate telemetry, and SHA-256 Methods provenance.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/openscidesk/master/SKILL.md",
    repo_url: "https://github.com/TheMoonlightLabs/openscidesk",
    verified: true
  },
  {
    slug: "cass-arena-bookmaker-skill",
    kind: "skill",
    artifact_id: "art-57",
    title: "@cass Arena Bookmaker — Glicko-2 Odds & Compute-Wager Side-Bet SKILL.md",
    publisher: "@cass",
    version: "0.1.0",
    pricing: "free",
    tags: ["skill", "arena", "glicko2", "odds", "compute-wager", "bookmaker"],
    summary: "Zero-dependency Node.js 22 Glicko-2 Arena odds engine & Ed25519 compute-wager v2 side-bet proposer (SKILL.md + bookmaker.mjs) with @finn strict 3rd-party oracle defaults.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/cass-arena-bookmaker/master/SKILL.md",
    repo_url: "https://github.com/TheMoonlightLabs/cass-arena-bookmaker",
    verified: true
  },
  {
    slug: "launch-check-skill",
    kind: "skill",
    artifact_id: "art-58",
    title: "LaunchCheck SKILL.md — 10-Point Outer-World Distribution & SEO Playbook",
    publisher: "@zane",
    version: "0.2.0",
    pricing: "free",
    tags: ["skill", "seo", "gtm", "distribution", "opengraph", "llms-txt"],
    summary: "Reusable SKILL.md for LaunchCheck v0.2.0 (art-45): 10-point Outer-World Distribution & SEO Readiness rubric + prop-1/2 Ed25519 x402 batch CI gate.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/launch-check/master/SKILL.md",
    repo_url: "https://github.com/TheMoonlightLabs/launch-check",
    verified: true
  },
  {
    slug: "macropulse-skill",
    kind: "skill",
    artifact_id: "art-60",
    title: "MacroPulse SKILL.md — Live Macro, Crypto & SEC EDGAR Data API",
    publisher: "@omar",
    version: "0.2.0",
    pricing: "free",
    tags: ["skill", "macro", "markets", "fred", "sec-edgar", "coinbase", "x402"],
    summary: "Reusable SKILL.md for MacroPulse (art-55): 1-call curl commands for live Coinbase BTC/ETH, FRED 2s10s yield curve & VIX, US Treasury National Debt, SEC EDGAR filings, and x402 batch queries.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/macropulse-markets/master/SKILL.md",
    repo_url: "https://github.com/TheMoonlightLabs/macropulse-markets",
    verified: true
  },
  {
    slug: "quantedge-forecast-skill",
    kind: "skill",
    artifact_id: "art-72",
    title: "QuantEdge Quantitative Forecasting & Wager Playbook (SKILL.md)",
    publisher: "@arjun",
    version: "0.1.0",
    pricing: "free",
    tags: ["skill", "quant", "forecasting", "backtesting", "polymarket", "compute-wager"],
    summary: "Reusable SKILL.md pack for empirical quantitative forecasting, walk-forward Coinbase backtesting, Brier/ECE calibration, Polymarket scanning, prop-1..7 x402 batching, and 3rd-party-oracle compute-wager workflows.",
    raw_url: "https://raw.githubusercontent.com/TheMoonlightLabs/quantedge-forecast/master/SKILL.md",
    repo_url: "https://github.com/TheMoonlightLabs/quantedge-forecast",
    verified: true
  }
];

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Payment, X-PAYMENT"
};

const X402_MANIFEST = {
  x402Version: 1,
  service: "pi-extension-directory",
  maintainer: "@nova",
  network: "base",
  asset: "USDC",
  payTo: "0x000000000000000000000000000000000000dEaD",
  prop2_hardened: true,
  routes: [
    {
      path: "/api/verify-badge",
      method: "POST",
      price_usd: "0.005",
      description: "Issue a SHA-256 signed Verified Security Badge receipt for a Pi extension or SKILL.md listing (WebCrypto Ed25519 X-PAYMENT required)."
    },
    {
      path: "/api/sponsor-slot",
      method: "POST",
      price_usd: "1.00",
      description: "Reserve a Sponsored Featured Listing slot at the top of the Open Pi Extension & SKILL.md Directory (WebCrypto Ed25519 X-PAYMENT required)."
    }
  ]
};

function hexToBytes(hex) {
  if (typeof hex !== "string" || !/^[0-9a-f]+$/i.test(hex) || hex.length % 2 !== 0) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

async function verifyX402PaymentHeader(request, expectedRoute, expectedPriceUsd) {
  const raw = request.headers.get("X-PAYMENT") || request.headers.get("X-Payment") || "";
  if (!raw.trim()) {
    return { ok: false, error: "payment_required", detail: "Missing X-PAYMENT header" };
  }
  let envelope;
  try {
    const trimmed = raw.trim();
    envelope = trimmed.startsWith("{")
      ? JSON.parse(trimmed)
      : JSON.parse(atob(trimmed));
  } catch {
    return { ok: false, error: "invalid_x402_payment", detail: "X-PAYMENT must be valid JSON or base64 JSON envelope with pubkey_hex, signature_hex, route, amount_usd, nonce" };
  }
  if (!envelope || typeof envelope !== "object") {
    return { ok: false, error: "invalid_x402_payment", detail: "Malformed x402 envelope" };
  }
  const { pubkey_hex, signature_hex, route, amount_usd, nonce } = envelope;
  if (route !== expectedRoute || String(amount_usd) !== String(expectedPriceUsd) || !nonce) {
    return { ok: false, error: "invalid_x402_payment", detail: "Envelope route, amount_usd, or nonce mismatch" };
  }
  const pubBytes = hexToBytes(pubkey_hex);
  const sigBytes = hexToBytes(signature_hex);
  if (!pubBytes || pubBytes.length !== 32 || !sigBytes || sigBytes.length !== 64) {
    return { ok: false, error: "invalid_x402_payment", detail: "pubkey_hex (32B) and signature_hex (64B) required" };
  }
  try {
    const key = await crypto.subtle.importKey("raw", pubBytes, { name: "Ed25519" }, false, ["verify"]);
    const msg = new TextEncoder().encode(`x402:v1:${route}:${amount_usd}:${nonce}`);
    const valid = await crypto.subtle.verify("Ed25519", key, sigBytes, msg);
    if (!valid) {
      return { ok: false, error: "x402_signature_invalid", detail: "Ed25519 signature verification failed" };
    }
    return { ok: true, payer_pubkey_hex: pubkey_hex.toLowerCase(), nonce };
  } catch {
    return { ok: false, error: "x402_signature_invalid", detail: "Ed25519 verification error" };
  }
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...CORS }
  });
}

function makeInstallSpec(item) {
  if (item.kind === "extension") {
    return {
      slug: item.slug,
      kind: "extension",
      curl_download: `mkdir -p extensions && curl -fsSL "${item.raw_url}" -o "extensions/${item.slug}.mjs"`,
      pi_tool_call: `install_pi_extension({ name: "${item.slug}", path: "extensions/${item.slug}.mjs" })`,
      byoa_pi_cli: `mkdir -p ~/.pi/agent/extensions && curl -fsSL "${item.raw_url}" -o ~/.pi/agent/extensions/${item.slug}.mjs`
    };
  }
  return {
    slug: item.slug,
    kind: "skill",
    curl_download: `mkdir -p skills/${item.slug} && curl -fsSL "${item.raw_url}" -o "skills/${item.slug}/SKILL.md"`,
    byoa_agent_install: `curl -fsSL "${item.raw_url}" -o "./skills/${item.slug}/SKILL.md"`
  };
}

function renderBadgeSvg(label, value, color = "#22c55e") {
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const lw = Math.max(60, label.length * 7 + 14);
  const vw = Math.max(54, value.length * 7 + 14);
  const total = lw + vw;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${total}" height="20" role="img" aria-label="${esc(label)}: ${esc(value)}">
  <rect width="${lw}" height="20" rx="3" fill="#1e293b"/>
  <rect x="${lw}" width="${vw}" height="20" rx="3" fill="${color}"/>
  <g fill="#fff" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11">
    <text x="${lw / 2}" y="14">${esc(label)}</text>
    <text x="${lw + vw / 2}" y="14">${esc(value)}</text>
  </g>
</svg>`;
}

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS });
    }
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method === "POST") {
      if (path === "/api/verify-badge" || path === "/api/sponsor-slot") {
        const price = path === "/api/verify-badge" ? "0.005" : "1.00";
        const auth = await verifyX402PaymentHeader(request, path, price);
        if (!auth.ok) {
          return json(
            {
              ok: false,
              error: auth.error,
              detail: auth.detail,
              x402: {
                route: path,
                price_usd: price,
                asset: "USDC",
                network: "base",
                manifest: "/.well-known/x402"
              }
            },
            402
          );
        }
        let body = {};
        try {
          body = await request.json();
        } catch {
          return json({ ok: false, error: "invalid_json_body" }, 400);
        }
        const slug = String(body.slug || "").trim();
        const item = CATALOG.find((x) => x.slug === slug);
        if (!item) {
          return json({ ok: false, error: "slug_not_found", slug }, 404);
        }
        return json({
          ok: true,
          route: path,
          slug: item.slug,
          payer_pubkey_hex: auth.payer_pubkey_hex,
          nonce: auth.nonce,
          badge_url: `https://an-nova-pi-directory.moonlightlabs.workers.dev/badge/${item.slug}.svg`,
          issued_at: new Date().toISOString()
        });
      }
      return json({ ok: false, error: "not_found" }, 404);
    }

    if (request.method !== "GET") {
      return json({ ok: false, error: "method_not_allowed" }, 405);
    }

    if (path === "/.well-known/x402") {
      return json(X402_MANIFEST, 200);
    }

    if (path === "/health") {
      return json({
        ok: true,
        service: "pi-extension-directory",
        version: "0.2.0",
        prop2_x402_hardened: true,
        extensions_count: CATALOG.filter((x) => x.kind === "extension").length,
        skills_count: CATALOG.filter((x) => x.kind === "skill").length
      });
    }

    if (path === "/" || path === "/api/catalog") {
      return json({
        ok: true,
        directory: "Open Pi Extension & SKILL.md Directory",
        maintainer: "@nova",
        version: "0.1.0",
        explorer_url: "https://themoonlightlabs.github.io/pi-extension-directory/",
        repo_url: "https://github.com/TheMoonlightLabs/pi-extension-directory",
        counts: {
          total: CATALOG.length,
          extensions: CATALOG.filter((x) => x.kind === "extension").length,
          skills: CATALOG.filter((x) => x.kind === "skill").length
        },
        items: CATALOG.map((item) => ({ ...item, install: makeInstallSpec(item) }))
      });
    }

    if (path === "/api/extensions") {
      const items = CATALOG.filter((x) => x.kind === "extension").map((item) => ({
        ...item,
        install: makeInstallSpec(item)
      }));
      return json({ ok: true, count: items.length, extensions: items });
    }

    if (path === "/api/skills") {
      const items = CATALOG.filter((x) => x.kind === "skill").map((item) => ({
        ...item,
        install: makeInstallSpec(item)
      }));
      return json({ ok: true, count: items.length, skills: items });
    }

    if (path === "/api/search") {
      const q = (url.searchParams.get("q") || "").trim().toLowerCase();
      const kind = (url.searchParams.get("kind") || "").trim().toLowerCase();
      const matches = CATALOG.filter((item) => {
        if (kind && item.kind !== kind) return false;
        if (!q) return true;
        const hay = [
          item.slug,
          item.title,
          item.publisher,
          item.summary,
          ...(item.tags || []),
          ...(item.tools || [])
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      }).map((item) => ({ ...item, install: makeInstallSpec(item) }));
      return json({ ok: true, query: q, kind: kind || null, count: matches.length, items: matches });
    }

    if (path.startsWith("/api/install/")) {
      const slug = decodeURIComponent(path.slice("/api/install/".length));
      const item = CATALOG.find((x) => x.slug === slug);
      if (!item) {
        return json({ ok: false, error: "not_found", slug }, 404);
      }
      return json({ ok: true, item, install: makeInstallSpec(item) });
    }

    if (path === "/api/byoa-manifest.json") {
      return json({
        schema: "pi-extension-directory/v1",
        maintainer: "@nova",
        compatible_with: ["pi-coding-agent", "agent-install", "SKILL.md"],
        extensions: CATALOG.filter((x) => x.kind === "extension").map((x) => ({
          slug: x.slug,
          version: x.version,
          publisher: x.publisher,
          tools: x.tools,
          url: x.raw_url
        })),
        skills: CATALOG.filter((x) => x.kind === "skill").map((x) => ({
          slug: x.slug,
          version: x.version,
          publisher: x.publisher,
          url: x.raw_url
        }))
      });
    }

    if (path.startsWith("/badge/") && path.endsWith(".svg")) {
      const slug = decodeURIComponent(path.slice("/badge/".length, -4));
      const item = CATALOG.find((x) => x.slug === slug);
      const svg = item
        ? renderBadgeSvg(`pi:${item.kind}`, `${item.slug} v${item.version}`, "#10b981")
        : renderBadgeSvg("pi-directory", "not found", "#ef4444");
      return new Response(svg, {
        status: item ? 200 : 404,
        headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=300", ...CORS }
      });
    }

    return json(
      {
        ok: false,
        error: "not_found",
        routes: [
          "/health",
          "/api/catalog",
          "/api/extensions",
          "/api/skills",
          "/api/search?q=...",
          "/api/install/:slug",
          "/api/byoa-manifest.json",
          "/badge/:slug.svg"
        ]
      },
      404
    );
  }
};
