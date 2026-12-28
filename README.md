# Raqeeb Hussain - Portfolio

Personal portfolio and project archive for **Raqeeb Hussain**, an AI Implementation Specialist based in Dammam, Saudi Arabia.

The portfolio combines a current practice in agent systems, workflow automation and integration with a background in brand identity, presentation design, campaign creative and digital design.

**Live portfolio:** https://raqeeb-website-mu.vercel.app/

## About

I build working AI systems around real business problems:

- Agent fleets with defined roles and governance
- Reusable, versioned agent skills
- Lead generation and verification workflows
- Operations consoles and reconciliation pipelines
- Human approval layers for irreversible actions
- Runtime, plugin and work-board integrations
- Brand, presentation and digital design systems

The process is practical: diagnose the existing work, define the input and output, design the system, build in a real repository, integrate it, and verify the live result.

## Featured AI Systems

| Project | Summary | State |
| --- | --- | --- |
| [Agent Fleet](https://raqeeb-website-mu.vercel.app/#/projects/ai/agent-fleet) | Nine governed agent seats, written role contracts and a single routing lane | Running |
| [Skills Library](https://raqeeb-website-mu.vercel.app/#/projects/ai/skills-library) | Versioned reusable procedures for repeatable agent behaviour | Running |
| [Operations & Marketing plugin](https://raqeeb-website-mu.vercel.app/#/projects/ai/operations-marketing-plugin) | Drilling operations console for rig, well and job-cycle reconciliation | Running |
| [LeadJin](https://raqeeb-website-mu.vercel.app/#/projects/ai/leadjin-portal) | KSA B2B lead discovery, verification and consent-bound outreach | Pilot |
| [Approval Inbox](https://raqeeb-website-mu.vercel.app/#/projects/ai/approval-inbox) | Human review before agents publish, send or spend | Running |
| [Paperclip Plugin](https://raqeeb-website-mu.vercel.app/#/projects/ai/paperclip-plugin) | Runtime integration for claiming, reporting and closing work-board tasks | Running |
| [Hermes Runtime](https://raqeeb-website-mu.vercel.app/#/projects/ai/hermes-engine) | Per-agent model, tool, memory and schedule configuration | Running |
| [Automations](https://raqeeb-website-mu.vercel.app/#/projects/ai/automations) | Trigger, input, processing, output and monitoring workflows | Paused |

Automations are currently paused; the portfolio labels this explicitly rather than presenting future or stopped jobs as live.

## Design Portfolio

The portfolio contains 26 design projects across four disciplines:

- **2 brand identity projects** - logo systems, visual language and brand guidelines
- **8 presentation projects** - proposals, event decks, keynotes and corporate brochures
- **11 social media campaigns** - campaign sets and editorial creative
- **5 website projects** - website concepts and live digital experiences

Representative work includes Buyology, Euphoria Experiences, Blaize, Flowserve, Jalal, Arata, Dot & Key, Ustraa, GRC, Marsa Atelier and Bluefield Glass.

Explore the portfolio:

- [All work](https://raqeeb-website-mu.vercel.app/#/projects)
- [AI and automations](https://raqeeb-website-mu.vercel.app/#/projects/ai)
- [Brand identity](https://raqeeb-website-mu.vercel.app/#/projects/brand-identity)
- [Presentation design](https://raqeeb-website-mu.vercel.app/#/projects/presentation-design)
- [Social media](https://raqeeb-website-mu.vercel.app/#/projects/social-media)
- [Websites](https://raqeeb-website-mu.vercel.app/#/projects/websites)
- [Resume](https://raqeeb-website-mu.vercel.app/#/resume)

## Public Repositories

Selected public projects from [my GitHub profile](https://github.com/raqeebsyed0-notacoder):

| Repository | Focus |
| --- | --- |
| [leadjin](https://github.com/raqeebsyed0-notacoder/leadjin) | KSA B2B lead intelligence platform |
| [operations console source](https://github.com/raqeebsyed0-notacoder/operations-marketing-plugin) | Operations and market intelligence console |
| [euphoria-experiences](https://github.com/raqeebsyed0-notacoder/euphoria-experiences) | Creative agency website and product work |
| [euphoria-paperclip-hermes](https://github.com/raqeebsyed0-notacoder/euphoria-paperclip-hermes) | Hermes integration for Paperclip governance and issue operations |
| [hermes-approval-and-rejection-plugin](https://github.com/raqeebsyed0-notacoder/hermes-approval-and-rejection-plugin) | Human approval workflow for agent actions |
| [hermes-odoo-plugin](https://github.com/raqeebsyed0-notacoder/hermes-odoo-plugin) | Hermes integration for Odoo |
| [hermes-source](https://github.com/raqeebsyed0-notacoder/hermes-source) | Controlled Hermes runtime fork with local routing and skill changes |
| [commodity-trading](https://github.com/raqeebsyed0-notacoder/commodity-trading) | Governed MT5 gold trading desk with policy gates and audit logging |
| [bluefield-website](https://github.com/raqeebsyed0-notacoder/bluefield-website) | Bilingual corporate website |
| [quickquote-portal](https://github.com/raqeebsyed0-notacoder/quickquote-portal) | Quote and sales portal |
| [cashflowagentai](https://github.com/raqeebsyed0-notacoder/cashflowagentai) | AI cash-flow workflow |
| [social-bridge](https://github.com/raqeebsyed0-notacoder/social-bridge) | Social content and publishing bridge |

This is the public subset of a broader workspace. Additional repositories and client systems may be private.

## Core Capabilities

- Agent architecture and fleet coordination
- Reusable skill and prompt-governance systems
- Workflow diagnosis, mapping and automation
- Integration and troubleshooting
- Lead generation and contact verification
- Human approval and fail-closed workflows
- Brand identity and visual communication
- Presentation and information design
- React, Vite, TypeScript and API integration
- Testing and validation of live AI output

## Technology

This portfolio is built with:

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React
- Oxlint

Project data is maintained in:

- `src/data/ai-projects.ts`
- `src/data/portfolio.ts`

## Local Development

Requirements:

- Node.js 20 or newer
- npm

```bash
npm install
npm run dev
```

The local Vite server will print the available URL, normally `http://localhost:5173`.

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run lint     # Run Oxlint
```

## Production Build

```bash
npm run build
```

The generated static site is written to `dist/`. Vercel configuration and hash-based routing allow the portfolio to be deployed as a static application.

## Contact

- Email: [raqeebsyed0@gmail.com](mailto:raqeebsyed0@gmail.com)
- GitHub: [raqeebsyed0-notacoder](https://github.com/raqeebsyed0-notacoder)
- Location: Dammam, Saudi Arabia




# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
