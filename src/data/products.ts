import type { AiProject } from './types'
import { asset } from '../lib/assets'

/**
 * In-house products — the operating business behind the AI systems catalogue.
 * Kept separate from the eight-system AI catalogue: a product is something the
 * business operates and ships; a system entry is a piece of the operating practice.
 * Statuses are literal: Live / Pilot / Prototype. Roadmap items live in `limits`,
 * never in `how`.
 */
const productsRaw: AiProject[] = [
  {
    id: 'leadjin-product',
    title: 'LEADJIN',
    slug: 'leadjin-product',
    eyebrow: 'SALES INTELLIGENCE · KSA MARKET · PILOT',
    lede: 'A B2B prospecting and sales-intelligence platform for Saudi markets. Jin, the AI sales colleague, supports company discovery, contact research, source-backed verification, pipeline workflows and permission-first outreach.',
    summary: 'KSA B2B prospecting and sales intelligence: discovery, contact research and source-backed verification, with pipeline state kept in the product\'s own tables.',
    how: [
      'Company discovery: public sources and indexed search, with each stage reporting whether it returned data or not.',
      'Contact research: people found on company pages, social bios and public profiles, never through a logged-in scrape.',
      'Source-backed verification: mail server records first, then a real handshake, with evidence and timestamp stored.',
      'Pipeline workflows: prospects move through stages in the product\'s own tables; no external CRM is required.',
      'Permission-first outreach: a discovered contact needs recorded consent, a three-email cadence, a real sender identity and an opt-out.',
    ],
    contribution: 'Product definition, the discovery and verification pipeline, the sending rules, the interface, and the local model wiring.',
    verified: 'Running locally at audit time, with the local model over Ollama and a separate decision service. Harvest returns leads and the working database holds a real outreach history. It is a pilot, not a subscriber product: users do not subscribe to a lead feed.',
    limits: 'Pilot, not production. Roadmap, not implemented: Nous Portal sign-in; Saudi hosting and regional data residency. No PDPL certification is claimed. Registry lookup is optional and needs a known CR; Places returns no email and no people, so contact harvesting is the load-bearing step. No Twenty CRM integration exists.',
    status: 'Pilot',
    role: 'Business module build',
    stack: ['React 19', 'Vite', 'Express', 'SQLite', 'Hermes Agent'],
    architecture: '/assets/ai/diagrams/products/leadjin-portal.png',
    architectureWidth: 3560,
    architectureHeight: 2138,
    architectureCard: '/assets/ai/diagrams/products/leadjin-portal-card.webp',
    architectureCaption: 'System architecture diagram',
    screenshots: [],
    links: [
      { label: 'Interactive LeadJin Architecture', url: '/assets/ai/diagrams/products/leadjin-portal.html', type: 'diagram', width: 1040, height: 624 },
      { label: 'Live site', url: 'https://leadjin.euphoriaexperiences.com/', type: 'external' },
    ],
    demos: [],
    seoTitle: 'LeadJin: KSA Sales Intelligence Platform | Raqeeb Hussain',
    seoDescription: 'LeadJin is a pilot B2B prospecting and sales-intelligence platform for Saudi markets: discovery, contact research, source-backed verification and permission-first outreach, with roadmap items kept separate from live capability.',
  },
  {
    id: 'ayar-product',
    title: 'AYAR',
    slug: 'ayar-product',
    eyebrow: 'AI TOOLS FIELD GUIDE · ARABIC-FIRST · LIVE',
    lede: 'An Arabic-first AI tools field guide for Saudi and Gulf Arabic use cases. Evidence-led: published sources, testing records, and a clear line between sourced, tested and untested claims.',
    summary: 'A searchable directory and prompt library where every claim carries its evidence status: sourced, lab-tested or queued. Not every tool is benchmarked or scored.',
    how: [
      'Tool directory: 45 entries, each with vendor, access, licence, price context, summary, verdict and evidence.',
      'Evidence status: 30 sourced, 3 verified/lab-tested and 12 queued. A queued entry is not a bad entry; it is unverified.',
      'Prompt library: 21 practical prompts for real Saudi tasks, with dialect variants, context and pitfalls.',
      'Dialect benchmark: twelve probes across register dimensions, with raw outputs archived for native review.',
      'Publishing rule: a numeric score needs a cited source or an archived test run; otherwise it stays blank or untested.',
    ],
    contribution: 'The field-guide structure, the evidence model, the prompt library and the Arabic-first editorial approach.',
    verified: 'Repository data checked 2026-12-28: 45 tools, 21 practical prompts, 30 sourced entries, 3 verified/lab-tested entries and 12 queued entries. Twelve dialect probes.',
    limits: 'Not every tool is benchmarked or scored. Lab-tested means a raw run exists, not a numeric score: scores wait for native review. Untested means untested, not bad. The site does not claim a complete market scan.',
    status: 'Live',
    role: 'Product & content build',
    stack: ['Python', 'Static site', 'JSON', 'Playwright'],
    architecture: 'assets/products/ayar-live-desktop.webp',
    architectureWidth: 1440,
    architectureHeight: 900,
    architectureCard: 'assets/products/ayar-live-desktop.webp',
    architectureCaption: 'Product interface: live site, desktop',
    screenshots: [
      'assets/products/ayar-live-desktop.webp',
      'assets/products/ayar-live-mobile.webp',
    ],
    links: [
      { label: 'Live site', url: 'https://ayar-orpin.vercel.app/', type: 'external' },
      { label: 'GitHub repository', url: 'https://github.com/raqeebsyed0-notacoder/ayar', type: 'repo' },
      { label: 'LLM reference file', url: 'https://ayar-orpin.vercel.app/llms.txt', type: 'external' },
    ],
    demos: [],
    seoTitle: 'Ayar: Arabic-First AI Tools Field Guide | Raqeeb Hussain',
    seoDescription: 'Ayar is a live Arabic-first AI tools field guide for Saudi and Gulf Arabic: 45 tools, 21 practical prompts, and a clear line between sourced, tested and queued entries.',
  },
  {
    id: 'cashflowengine-product',
    title: 'CASHFLOWENGINE',
    slug: 'cashflowengine-product',
    eyebrow: 'AI CFO PROTOTYPE · HERMES AGENT · PROTOTYPE',
    lede: 'A standalone AI CFO prototype built around Hermes Agent. Specialist financial workflows investigate financial information, verify findings and prepare recommendations for a human director.',
    summary: 'A prototype for coordinated financial analysis: specialist agents investigate, verify findings and prepare a recommendation; a human director decides.',
    how: [
      'Investigation: specialist workflows examine cash, receivables, payables, risk, margins and forecasting from the provided records.',
      'Verification: findings and calculations are checked before a recommendation is prepared.',
      'Recommendation: the CFO lead prepares findings, trade-offs, assumptions and a proposed next step for a human director.',
      'Human control: actions that commit the business, move money or contact external parties require explicit human approval.',
      'Recorded execution: approved work can run through labelled simulated workflows, with an append-only audit trail.',
    ],
    contribution: 'The CFO workflow design, the specialist roles, the verification boundary and the human approval model.',
    verified: 'Repository status 2026-12-24: championship prototype; 228 tests passed and 2 skipped at commit 13a2e64; sample data only, simulated send, no money moves; not production for real customer data.',
    limits: 'Prototype, not a deployed autonomous CFO. Demos use sample data; external sends are simulated; no money moves; not production-ready for real customer financial data. No public live URL. The director approval stand-in is not tamper-proof.',
    status: 'Prototype',
    role: 'Financial workflow prototype',
    stack: ['Hermes Agent', 'Python', 'MCP', 'PostgreSQL'],
    architecture: 'assets/products/cashflow-first-page.webp',
    architectureWidth: 1400,
    architectureHeight: 781,
    architectureCard: 'assets/products/cashflow-first-page.webp',
    architectureCaption: 'Prototype document: first page',
    screenshots: ['assets/products/cashflow-first-page.webp'],
    links: [
      { label: 'GitHub repository', url: 'https://github.com/raqeebsyed0-notacoder/cashflowagentai', type: 'repo' },
    ],
    demos: [],
    seoTitle: 'CashFlowEngine: AI CFO Prototype | Raqeeb Hussain',
    seoDescription: 'CashFlowEngine is a standalone AI CFO prototype on Hermes Agent: specialist financial workflows investigate, verify findings and prepare recommendations for a human director, with sample data and simulated sends.',
  },
]

// Asset paths are stored relative to the site root (assets/...); make them
// root-relative once so every route resolves them (relative paths break on
// real path routes).
export const products: AiProject[] = productsRaw.map((p) => ({
  ...p,
  architecture: asset(p.architecture),
  architectureCard: asset(p.architectureCard),
  screenshots: p.screenshots.map(asset),
}))