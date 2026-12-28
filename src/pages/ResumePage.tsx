import PageLayout from '../components/PageLayout'
import { Mail, Phone, MapPin, Download } from 'lucide-react'

// Contact details are held in one place so the visible text and the mail/tel
// hrefs can never drift apart. These are the audited contact facts.
const PHONE = '+966 58 118 6819'
const EMAIL = 'raqeebsyed0@gmail.com'
const LOCATION = 'Dammam, Saudi Arabia'

const summary =
  'Graphic designer and AI product builder. I design brand identities, visual systems and marketing collateral, then build the working software behind them: agent fleets, lead pipelines, operations consoles and approval layers. My design and marketing background means I define the problem in business terms before choosing a tool, and I keep the creative brief and the product spec on the same page.'

// Experience lines are page catalogue data from the audited brief: company
// names, job titles and date ranges are unchanged.
const experience = [
  'Senior Graphic Designer, Euphoria Experiences, Jan 2026 to Present, Dammam, KSA',
  'Visual Communications & Pre-Sales Specialist, White Graphics Advertising Co., Nov 2024 to Jan 2026, Dammam, KSA',
  'Senior Creative & Marketing Specialist, Tawasol Advertising Agency / Mounts & Seas Entertainments, Jan 2023 to Oct 2023, KSA & India',
  'Marketing Communications Specialist, Learn Bay / Eloappz / D Third Eye Studio, Aug 2020 to Dec 2022, India',
]

// Client names are the audited brief's list; kept so hospitality and real
// estate work stays visible on the page, not only in the project data.
const clients = [
  'Euphoria Experiences',
  'Buyology',
  'GRC',
  'Jalal',
  'Marsa Atelier',
  'Najd Sands',
  'Flowserve',
  'Blaize',
  'White Graphics',
]

// Selected work: real routes only. Each entry points at a published project
// page, so the link and the portfolio data cannot disagree.
const selectedWork = [
  {
    title: 'Euphoria Experiences',
    detail: 'Brand identity and logo system for the creative agency itself, built to work on a proposal cover and in a social feed.',
    href: '/projects/brand-identity/euphoria-experiences-brand',
  },
  {
    title: 'Flowserve Event Presentation',
    detail: 'Widescreen event keynote design: a presentation built for a live room, not a slide deck read later.',
    href: '/projects/presentation-design/flowserve',
  },
  {
    title: 'Arata Campaign',
    detail: 'Social creative campaign and visual system across a set of feed posts.',
    href: '/projects/social-media/arata',
  },
  {
    title: 'GRC Website Evolution',
    detail: 'Three website iterations exploring visual evolution, captured as a design direction rather than a live build.',
    href: '/projects/websites/grc',
  },
  {
    title: 'LeadJin',
    detail: 'KSA lead discovery, verification and pipeline tracking held in its own database tables, with an approval layer in front of irreversible actions.',
    href: '/projects/ai/leadjin-portal',
  },
  {
    title: 'LeadJin Product',
    detail: 'The in-house product form of the same lead pipeline, shipped as a working application rather than a prototype.',
    href: '/projects/products/leadjin-product',
  },
]

// Tools are listed only where the repo carries evidence: the README technology
// list, the project stack arrays and the Playwright dev dependency. Anything a
// recruiter might assume but the repo does not show is deliberately absent.
const softwareTools = [
  'Design and front end: React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React',
  'AI and automation: Hermes Agent, Plugin SDK, MCP, Paperclip API, Python, YAML',
  'Automation and data: Playwright, PostgreSQL, JSON, static site generation',
]

const sections = [
  {
    title: 'DESIGN & CREATIVE SKILLS',
    items: [
      'Graphic Design',
      'Brand Identity',
      'Visual Communication',
      'Advertising',
      'Art Direction',
      'Marketing Collateral',
    ],
  },
  {
    title: 'MARKETING & COMMERCIAL',
    items: [
      'Marketing Communications',
      'Campaign Design',
      'Business Development',
      'Sales Presentations',
      'Client Engagement',
    ],
  },
  {
    title: 'AI SYSTEMS BUILT',
    items: [
      'Agent Fleet: nine agent seats and an orchestration lane under one governed board',
      'Skills Library: versioned, reusable agent procedures',
      'LeadJin: KSA lead discovery, verification and pipeline tracking in its own tables',
      'Operations & Marketing plugin: rig, well and job-cycle console with reconciliation',
      'Approval Inbox: human review in front of irreversible agent actions',
      'Paperclip Plugin: connects the agent runtime to the work board (Running)',
      'Hermes Runtime Integration: runtime configuration with recorded runs (Running)',
      'Automations: scheduled workflows and pipelines (Paused, nothing scheduled today)',
    ],
  },
  {
    title: 'CORE STRENGTHS',
    items: [
      'Requirements and workflow definition',
      'Building with AI coding agents against real repositories',
      'Integration and troubleshooting',
      'Testing and validation of AI output',
      'Presentation and information design',
    ],
  },
]

export default function ResumePage() {
  return (
    <PageLayout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-xs text-white/50 uppercase tracking-widest mb-4">
            Resume
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl tracking-wide uppercase font-normal leading-[0.9]">
            RAQEEB HUSSAIN
          </h1>
          <p className="text-base sm:text-lg text-white/80 mt-4">
            Graphic Designer &amp; AI Product Builder
          </p>
          <p className="text-sm text-white/60 mt-1">
            Brand identity, visual communication and campaign design, plus AI systems and in-house products.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-5">
            <a
              href="/assets/resume/raqeeb-hussain-resume.pdf"
              download
              className="inline-flex min-h-11 items-center gap-2 border border-white/20 px-4 py-2 text-xs uppercase tracking-widest text-white/80 transition-colors hover:border-white/50 hover:text-white no-print"
            >
              <Download size={14} />
              Download resume (PDF)
            </a>
            <span className="text-xs text-white/40 no-print">
              Text-extractable PDF for applicant tracking systems
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 text-xs text-white/50 mb-12 pb-8 border-b border-white/10">
          <a href={`mailto:${EMAIL}`} className="flex min-h-11 items-center gap-1.5 py-1.5 underline underline-offset-4 decoration-white/30">
            <Mail size={12} />
            <span className="underline underline-offset-4 decoration-white/30">{EMAIL}</span>
          </a>
          <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="flex min-h-11 items-center gap-1.5 py-1.5 underline underline-offset-4 decoration-white/30">
            <Phone size={12} />
            <span className="underline underline-offset-4 decoration-white/30">{PHONE}</span>
          </a>
          <span className="flex items-center gap-1.5">
            <MapPin size={12} />
            {LOCATION}
          </span>
        </div>

        <section className="mb-12">
          <h2 className="text-xs text-white/50 uppercase tracking-widest mb-3">
            Profile
          </h2>
          <p className="text-sm text-white/80 leading-relaxed max-w-2xl">{summary}</p>
        </section>

        {sections.map((section) => (
          <section key={section.title} className="mb-10">
            <h2 className="text-xs text-white/50 uppercase tracking-widest mb-4">
              {section.title}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
              {section.items.map((item) => (
                <li key={item} className="text-sm text-white/80 flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-white/30 mt-2 shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="mb-10">
          <h2 className="text-xs text-white/50 uppercase tracking-widest mb-4">
            EXPERIENCE
          </h2>
          <div className="space-y-3">
            {experience.map((line) => (
              <p key={line} className="text-sm text-white/80 leading-relaxed border-l border-white/10 pl-4">
                {line}
              </p>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xs text-white/50 uppercase tracking-widest mb-4">
            SELECTED CLIENTS
          </h2>
          <p className="text-sm text-white/80 leading-relaxed">
            {clients.join(' · ')}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xs text-white/50 uppercase tracking-widest mb-4">
            SELECTED WORK
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {selectedWork.map((entry) => (
              <li key={entry.href} className="text-sm text-white/80 leading-relaxed">
                <a
                  href={entry.href}
                  className="inline-flex min-h-6 items-center text-white underline underline-offset-4 decoration-white/30 hover:decoration-white"
                >
                  {entry.title}
                </a>
                <span className="block text-white/60 mt-1">{entry.detail}</span>
                <span className="block text-white/35 text-xs mt-1">{entry.href}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-xs text-white/50 uppercase tracking-widest mb-4">
            SOFTWARE &amp; TOOLS
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
            {softwareTools.map((tool) => (
              <li key={tool} className="text-sm text-white/80 leading-relaxed">
                {tool}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xs text-white/50 uppercase tracking-widest mb-4">
            EDUCATION &amp; LANGUAGES
          </h2>
          <p className="text-sm text-white/80 leading-relaxed">
            BA Journalism &amp; Mass Communication, IMS Unison University (2017-2020), fluent English, conversational Arabic and Urdu.
          </p>
        </section>

      </div>
    </PageLayout>
  )
}